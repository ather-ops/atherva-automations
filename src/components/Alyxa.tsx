import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import AlyxaRobot from "./AlyxaRobot";
import { getAlyxaAnswer, type AlyxaAnswer } from "../lib/alyxaKnowledge";

type Message = AlyxaAnswer & { id: number; from: "alyxa" | "you" };

export default function Alyxa({ open, onOpen, onClose, onContact }: { open: boolean; onOpen: () => void; onClose: () => void; onContact: () => void }) {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "alyxa", text: "Hi, I'm Alyxa from the Atherva Automations team. I can explain our services, live demos, project downloads, delivery times and policies. What would you like to know?" }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const feed = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = useRef(1);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement;
    const focusTimer = window.setTimeout(() => composer.current?.focus(), 80);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", escape);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", escape);
      if (previousFocus.current?.isConnected) previousFocus.current.focus();
      else launcher.current?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [messages, typing, open]);

  const send = (text: string) => {
    const clean = text.trim().slice(0, 1000);
    if (!clean || timer.current) return;
    setMessages((current) => [...current, { id: id.current++, from: "you", text: clean }]);
    setInput("");
    setTyping(true);
    timer.current = setTimeout(() => {
      const answer = getAlyxaAnswer(clean);
      setMessages((current) => [...current, { id: id.current++, from: "alyxa", ...answer }]);
      setTyping(false);
      timer.current = null;
    }, 550);
  };

  const submit = (event: FormEvent) => { event.preventDefault(); send(input); };

  return (
    <>
      {!open && (
        <button ref={launcher} type="button" onClick={onOpen} className="alyxa-launcher" aria-label="Open Alyxa, the Atherva Automations assistant" aria-expanded={false} aria-controls="alyxa-panel">
          <span className="alyxa-launcher__robot"><AlyxaRobot /></span>
          <span className="alyxa-launcher__copy">
            <strong>Ask Alyxa</strong>
            <span>AI assistant · online</span>
          </span>
          <span className="alyxa-launcher__dot" />
        </button>
      )}
      {open && <section id="alyxa-panel" className="alyxa-panel" role="dialog" aria-modal="false" aria-label="Chat with Alyxa">
        <header className="alyxa-header"><span className="alyxa-avatar"><AlyxaRobot size={52} active /></span><div><strong>Alyxa</strong><span>Atherva Automations assistant · online</span></div><button className="icon-button" type="button" onClick={onClose} aria-label="Close Alyxa"><Icon name="close" size={19} /></button></header>
        <div className="alyxa-disclosure"><span /> Local policy guide / updated 08 Sep 2026</div>
        <div ref={feed} className="alyxa-feed" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversation with Alyxa">
          {messages.map((message) => <div key={message.id} className={`alyxa-message alyxa-message--${message.from}`}><span className="sr-only">{message.from === "you" ? "You" : "Alyxa"}: </span><span className="alyxa-message__text">{message.text}</span>{message.link && <Link className="alyxa-citation" to={message.link.to} onClick={onClose}>{message.link.label}<Icon name="arrowUp" size={12} /></Link>}</div>)}
          {typing && <div className="alyxa-typing" role="status" aria-label="Alyxa is preparing a reply"><i /><i /><i /></div>}
        </div>
        <div className="alyxa-questions">{["Project downloads", "Delivery times", "Data retention", "Refunds & revisions"].map((question) => <button type="button" disabled={typing} key={question} onClick={() => send(question)}>{question}</button>)}</div>
        <form className="alyxa-composer" onSubmit={submit}><input ref={composer} aria-label="Your message to Alyxa" maxLength={1000} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask Alyxa a question..." autoComplete="off" /><button type="submit" disabled={typing || !input.trim()} aria-label="Send message"><Icon name="send" size={18} /></button></form>
        <button className="alyxa-handoff" type="button" onClick={onContact}>Talk to the team <Icon name="arrowUp" size={12} /></button>
      </section>}
    </>
  );
}