import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Icon } from "../components/Icon";
import { useCrewChat, type CrewMessage } from "./useCrewChat";

const prompts = ["Help me understand Alerti.", "How do I connect my Shopify store?", "How do price alerts work?", "How can I configure monitoring schedules?", "What can crew automate?"];
function Message({ message }: { message: CrewMessage }) {
  return <article className={`crew-message crew-message--${message.role}`}><span className="crew-message__avatar" aria-hidden="true">{message.role === "crew" ? <img src="/images/alerti/crew-mascot-transparent.png" alt="" /> : "Y"}</span><div><span className="crew-message__name">{message.role === "crew" ? "crew" : "You"}</span><p>{message.text}</p></div></article>;
}
export default function CrewChat() {
  const { messages, typing, send, reset } = useCrewChat();
  const [draft, setDraft] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, [messages, typing]);
  function submit(event?: FormEvent) { event?.preventDefault(); if (send(draft)) setDraft(""); }
  function onKey(event: KeyboardEvent<HTMLTextAreaElement>) { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); submit(); } }
  return <div className="crew-page"><div className="crew-page__ambient" aria-hidden="true" />
    <header className="crew-top"><div><span className="crew-overline">YOUR ALERTI ASSISTANT</span><h1>Meet crew<span>.</span></h1></div><button type="button" className="crew-reset" onClick={() => { reset(); setDraft(""); }}><Icon name="plus" size={15} /> New conversation</button></header>
    <div className="crew-status"><i /> crew Preview | Backend not connected</div>
    <div className="crew-feed" role="log" aria-label="Conversation" aria-live="polite">{messages.map(message => <Message key={message.id} message={message} />)}{typing && <div className="crew-typing" role="status"><span>crew is typing</span><i /><i /><i /></div>}<div ref={end} /></div>
    <div className={`crew-compose ${typing ? "crew-compose--answering" : ""}`}><img className="crew-mascot" src="/images/alerti/crew-mascot-transparent.png" alt="" /><div className="crew-compose__heading"><div><span>Meet your Alerti assistant</span><strong>What’s your next move?</strong></div></div>
      <form className="crew-input" onSubmit={submit}><label className="sr-only" htmlFor="crew-draft">Message crew</label><textarea id="crew-draft" rows={2} maxLength={2000} value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={onKey} placeholder="Ask about Alerti..." /><div className="crew-input__bottom"><span>Preview responses only · No live actions</span><button disabled={!draft.trim() || typing} type="submit" aria-label="Send message"><Icon name="arrowUp" size={20} /></button></div></form>
      <div className="crew-prompts" aria-label="Suggested prompts">{prompts.map(prompt => <button type="button" key={prompt} disabled={typing} onClick={() => send(prompt)}>{prompt}</button>)}</div>
    </div>
  </div>;
}
