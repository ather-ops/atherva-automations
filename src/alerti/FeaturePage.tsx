import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { ALERTI_TOPICS } from "./topics";

const PHOTOS: Record<string, { src: string; alt: string; credit: string; source: string }> = {
  stores: { src: "/images/alerti/packing-orders.jpg", alt: "Two people packing an online order in a small business workspace", credit: "Kampus Production", source: "https://www.pexels.com/photo/couple-packing-products-together-7289732/" },
  products: { src: "/images/alerti/product-shelves.jpg", alt: "An assortment of products displayed on shop shelves", credit: "Polina Tankilevitch", source: "https://www.pexels.com/photo/beauty-products-on-shelves-3735625/" },
  prices: { src: "/images/alerti/laptop-notebook.jpg", alt: "A laptop showing charts beside a notebook", credit: "Nataliya Vaitkevich", source: "https://www.pexels.com/photo/a-notebook-beside-a-laptop-with-graphs-6120209/" },
  stock: { src: "/images/alerti/product-shelves.jpg", alt: "An assortment of products displayed on shop shelves", credit: "Polina Tankilevitch", source: "https://www.pexels.com/photo/beauty-products-on-shelves-3735625/" },
  insights: { src: "/images/alerti/laptop-notebook.jpg", alt: "A laptop showing charts beside a notebook", credit: "Nataliya Vaitkevich", source: "https://www.pexels.com/photo/a-notebook-beside-a-laptop-with-graphs-6120209/" },
  alerts: { src: "/images/alerti/online-order.jpg", alt: "People preparing an online order beside a laptop", credit: "Kampus Production", source: "https://www.pexels.com/photo/woman-sitting-at-the-table-and-packing-orders-7857532/" },
  schedules: { src: "/images/alerti/laptop-notebook.jpg", alt: "A laptop showing charts beside a notebook", credit: "Nataliya Vaitkevich", source: "https://www.pexels.com/photo/a-notebook-beside-a-laptop-with-graphs-6120209/" },
};

export default function FeaturePage() {
  const { slug } = useParams();
  const index = ALERTI_TOPICS.findIndex(topic => topic.slug === slug);
  const topic = ALERTI_TOPICS[index];
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [slug]);
  if (!topic) return <main className="alerti-topic-notfound"><h1>Page not found.</h1><Link to="/alerti">Return to alerti</Link></main>;
  const next = ALERTI_TOPICS[(index + 1) % ALERTI_TOPICS.length];
  const photo = PHOTOS[topic.slug];
  return <div className="alerti-topic-page"><header className="alerti-topic-nav"><Link className="alerti-topic-brand" to="/alerti">alerti <small>BY ATHERVA</small></Link><nav aria-label="Alerti navigation"><Link to="/alerti#alerti-features">Features</Link><Link to="/alerti/app/crew">crew</Link><Link to="/alerti/app">Workspace</Link></nav><Link className="alerti-topic-back" to="/">Atherva ↗</Link></header>
  <main><section className="alerti-topic-hero"><div className="alerti-topic-hero__copy"><Link to="/alerti#alerti-features" className="alerti-topic-crumb">← ALL FEATURES</Link><p className="alerti-topic-eyebrow">ALERTI / {topic.label.toUpperCase()} · PLANNED</p><h1>{topic.title}</h1><p className="alerti-topic-lead">{topic.summary}</p><div className="alerti-topic-actions"><Link to="/alerti/app" className="alerti-topic-button">Explore the preview <Icon name="arrow" size={15} /></Link><Link to="/alerti/app/crew">Ask crew ↗</Link></div><p className="alerti-topic-disclaimer">In development · no live monitoring or actions are connected.</p></div><figure className="alerti-topic-photo"><img src={photo.src} alt={photo.alt} /><div className="alerti-topic-photo__badge" aria-hidden="true"><Icon name={topic.icon} size={26} /></div><figcaption>Illustrative stock photo · <a href={photo.source} target="_blank" rel="noreferrer">{photo.credit} / Pexels ↗</a></figcaption></figure></section>
  <section className="alerti-topic-detail"><div><span>THE IDEA</span><h2>A little more clarity,<br /><em>by design.</em></h2></div><div><p>{topic.detail}</p><div className="alerti-topic-note"><Icon name="info" size={18} /><span>Product capabilities, availability and timelines are not yet guaranteed.</span></div></div></section>
  <section className="alerti-topic-steps"><div><span>LOOKING AHEAD</span><h2>How it’s intended to work.</h2><p>These steps describe the planned experience, not functionality available today.</p></div><ol>{topic.steps.map((step,i) => <li key={step}><span>0{i+1}</span><p>{step}</p></li>)}</ol></section>
  <section className="alerti-topic-trust" aria-labelledby="alerti-topic-trust-title"><div><span>OPEN ABOUT THE DETAILS</span><h2 id="alerti-topic-trust-title">A clear picture of<br /><em>where things stand.</em></h2><p>Alerti is in development. This page describes an intended experience, not a service that is already monitoring stores.</p></div><div className="alerti-topic-trust__cards"><article><Icon name="search" size={20} /><h3>Public information</h3><p>The intended scope is publicly accessible Shopify product information. What is available will depend on each store.</p></article><article><Icon name="info" size={20} /><h3>Preview, not live data</h3><p>No stores, schedules or alerts are connected here. Photos are illustrative and do not depict Alerti customers or product screens.</p></article><article><Icon name="users" size={20} /><h3>Questions for a person?</h3><p>Availability and implementation details are still being developed. Ask the Atherva team if you need clarification.</p><Link to="/contact">Contact the team ↗</Link></article></div></section>
  <section className="alerti-topic-next"><div><span>KEEP EXPLORING</span><h2>{next.label}.</h2><p>Explore another part of the Alerti vision.</p></div><Link to={`/alerti/features/${next.slug}`}>Next feature <Icon name="arrow" size={17} /></Link></section></main>
  <footer className="alerti-topic-footer"><Link to="/alerti">alerti <span>by Atherva</span></Link><div><Link to="/alerti/app/crew">Meet crew</Link><Link to="/contact">Contact</Link><Link to="/">Atherva ↗</Link></div></footer></div>;
}
