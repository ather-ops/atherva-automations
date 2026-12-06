import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

type Role = "crew" | "user";
type Message = {
  id: number;
  role: Role;
  text: string;
  scope?: string;
  links?: { label: string; href: string }[];
  chips?: string[];
};

/* imports are kept below the types the file needs, matching the rest of the app */
import { askCrew, crewChips, crewWelcome } from "./crewKnowledge";

export default function CrewChat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "crew", text: crewWelcome, scope: "Crew · your Alerti guide", chips: crewChips },
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [messages, typing]);

  function send(value: string) {
    const text = value.trim();
    if (!text || timer.current) return false;
    setMessages((items) => [...items, { id: nextId.current++, role: "user", text }]);
    setDraft("");
    setTyping(true);
    timer.current = setTimeout(() => {
      const reply = askCrew(text);
      setMessages((items) => [
        ...items,
        { id: nextId.current++, role: "crew", text: reply.text, scope: reply.scope, links: reply.links, chips: reply.chips },
      ]);
      setTyping(false);
      timer.current = null;
    }, 480);
    return true;
  }

  function reset() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setTyping(false);
    setDraft("");
    setMessages([{ id: 0, role: "crew", text: crewWelcome, scope: "Crew · your Alerti guide", chips: crewChips }]);
    input.current?.focus();
  }

  const lastChips = [...messages].reverse().find((m) => m.role === "crew" && m.chips?.length)?.chips ?? crewChips;

  return (
    <div className="crew-page">
      <header className="crew-top">
        <div>
          <span className="crew-overline">Your Alerti assistant</span>
          <h1>Meet crew<span>.</span></h1>
          <p className="crew-sub">Answers come from the published Alerti product copy only — no live data, no backend.</p>
        </div>
        <button type="button" className="crew-reset" onClick={reset}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          New conversation
        </button>
      </header>

      <div className="crew-status"><i /> Preview · nothing is connected</div>

      <div className="crew-feed" role="log" aria-live="polite" aria-label="Conversation">
        {messages.map((message) => (
          <article key={message.id} className={`crew-message crew-message--${message.role}`}>
            {message.role === "crew" && (
              <span className="crew-avatar" aria-hidden="true">
                <img src="/images/alerti/crew-mascot-transparent.png" alt="" />
              </span>
            )}
            <div className="crew-bubble-wrap">
              {message.role === "crew" && message.scope && <span className="crew-scope">{message.scope}</span>}
              <div className="crew-bubble">
                <p>{message.text}</p>
                {message.links?.length ? (
                  <div className="crew-links">
                    {message.links.map((link) => (
                      <Link key={link.href + link.label} to={link.href} className="crew-link">
                        {link.label}
                        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        ))}

        {typing && (
          <div className="crew-message crew-message--crew" role="status">
            <span className="crew-avatar" aria-hidden="true"><img src="/images/alerti/crew-mascot-transparent.png" alt="" /></span>
            <div className="crew-bubble crew-bubble--typing">
              <i /><i /><i />
            </div>
          </div>
        )}
        <div ref={end} />
      </div>

      <div className="crew-compose">
        <form
          className="crew-input"
          onSubmit={(event) => { event.preventDefault(); send(draft); }}
        >
          <label className="sr-only" htmlFor="crew-draft">Message crew</label>
          <textarea
            id="crew-draft"
            ref={input}
            rows={2}
            maxLength={2000}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                send(draft);
              }
            }}
            placeholder="Ask about Alerti — monitoring, prices, alerts, schedules…"
          />
          <div className="crew-input__bottom">
            <span>Preview answers only · no live actions</span>
            <button type="submit" disabled={!draft.trim() || typing} aria-label="Send message">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </form>

        <div className="crew-prompts" aria-label="Suggested questions">
          {lastChips.map((chip) => (
            <button type="button" key={chip} disabled={typing} onClick={() => send(chip)}>{chip}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
