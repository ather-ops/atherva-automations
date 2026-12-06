import { useRef } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { ALERTI_TOPICS } from "./topics";
export default function FeatureStrip() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => track.current?.scrollBy({ left: direction * 270, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return <div className="alerti-strip" aria-label="Explore planned Alerti features"><div className="alerti-strip__header"><span>EXPLORE THE VISION <small>· ALL FEATURES IN DEVELOPMENT</small></span><div><button type="button" onClick={() => scroll(-1)} aria-label="Scroll features left"><Icon name="left" size={16} /></button><button type="button" onClick={() => scroll(1)} aria-label="Scroll features right"><Icon name="arrow" size={16} /></button></div></div><div className="alerti-strip__track" ref={track} tabIndex={0} aria-label="Planned features, scroll horizontally">{ALERTI_TOPICS.map(topic => <Link to={`/alerti/features/${topic.slug}`} key={topic.slug} className="alerti-strip__card"><span><Icon name={topic.icon} size={18} /></span><div><strong>{topic.label}</strong><small>EXPLORE FEATURE ↗</small></div></Link>)}</div></div>;
}
