import { useEffect, useRef, useState } from "react";
import { getDemoResponse } from "./demoResponses";

export type CrewMessage = { id: number; role: "crew" | "user"; text: string };
export const WELCOME = "Hey! I'm crew, your Alerti assistant.\n\nI can help you understand Alerti, explore its capabilities, and guide you through setting up your product monitoring workspace.\n\nWhat would you like to do today?";
export function useCrewChat() {
  const [messages, setMessages] = useState<CrewMessage[]>([{ id: 0, role: "crew", text: WELCOME }]);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextId = useRef(1);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function send(value: string) {
    const text = value.trim();
    if (!text || timer.current) return false;
    setMessages(items => [...items, { id: nextId.current++, role: "user", text }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages(items => [...items, { id: nextId.current++, role: "crew", text: getDemoResponse(text) }]);
      setTyping(false); timer.current = null;
    }, 650);
    return true;
  }
  function reset() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null; setTyping(false); setMessages([{ id: 0, role: "crew", text: WELCOME }]);
  }
  return { messages, typing, send, reset };
}
