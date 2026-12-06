import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { ALERTI_TOPICS } from "./topics";

export default function FeaturePage() {
  const { slug } = useParams();
  const index = ALERTI_TOPICS.findIndex(topic => topic.slug === slug);
  const topic = ALERTI_TOPICS[index];
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [slug]);
  if (!topic) return <main className="alerti-topic-notfound"><h1>Page not found.</h1><Link to="/alerti">Return to alerti</Link></main>;
  const next = ALERTI_TOPICS[(index + 1) % ALERTI_TOPICS.length];
  return <div className="alerti-topic-page"><header className="alerti-topic-nav"><Link className="alerti-topic-brand" to="/alerti">alerti <small>BY ATHERVA</small></Link><nav aria-label="Alerti navigation"><Link to="/alerti#alerti-features">Features</Link><Link to="/alerti/app/crew">crew</Link><Link to="/alerti/app">Workspace</Link></nav><Link className="alerti-topic-back" to="/">Atherva ↗</Link></header>
  <main><section className="alerti-topic-hero"><div className="alerti-topic-hero__copy"><Link to="/alerti#alerti-features" className="alerti-topic-crumb">← ALL FEATURES</Link><p className="alerti-topic-eyebrow">ALERTI / {topic.label.toUpperCase()} · PLANNED</p><h1>{topic.title}</h1><p className="alerti-topic-lead">{topic.summary}</p><div className="alerti-topic-actions"><Link to="/alerti/app" className="alerti-topic-button">Explore the preview <Icon name="arrow" size={15} /></Link><Link to="/alerti/app/crew">Ask crew ↗</Link></div><p className="alerti-topic-disclaimer">In development · no live monitoring or actions are connected.</p></div><div className={`alerti-glass alerti-glass--${index}`} aria-hidden="true"><div className="alerti-glass__halo" /><div className="alerti-glass__ring" /><div className="alerti-glass__tile"><Icon name={topic.icon} size={66} /></div><div className="alerti-glass__orb alerti-glass__orb--one" /><div className="alerti-glass__orb alerti-glass__orb--two" /></div></section>
  <section className="alerti-topic-detail"><div><span>THE IDEA</span><h2>A little more clarity,<br /><em>by design.</em></h2></div><div><p>{topic.detail}</p><div className="alerti-topic-note"><Icon name="info" size={18} /><span>Product capabilities, availability and timelines are not yet guaranteed.</span></div></div></section>
  <section className="alerti-topic-steps"><div><span>LOOKING AHEAD</span><h2>How it’s intended to work.</h2><p>These steps describe the planned experience, not functionality available today.</p></div><ol>{topic.steps.map((step,i) => <li key={step}><span>0{i+1}</span><p>{step}</p></li>)}</ol></section>
  <section className="alerti-topic-next"><div><span>KEEP EXPLORING</span><h2>{next.label}.</h2><p>Explore another part of the Alerti vision.</p></div><Link to={`/alerti/features/${next.slug}`}>Next feature <Icon name="arrow" size={17} /></Link></section></main>
  <footer className="alerti-topic-footer"><Link to="/alerti">alerti <span>by Atherva</span></Link><div><Link to="/alerti/app/crew">Meet crew</Link><Link to="/contact">Contact</Link><Link to="/">Atherva ↗</Link></div></footer></div>;
}
