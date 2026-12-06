import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ALERTI_TOPICS } from "./topics";

/*
 * The seven feature pages, in the portfolio's card language: warm paper,
 * near-black ink, a serif italic accent, a small numeric index and a row of
 * gradient-art cards. Each topic still owns its own copy — nothing here
 * invents capability Alerti does not have.
 */

const PHOTOS: Record<string, { src: string; alt: string; credit: string; source: string }> = {
  stores: { src: "/images/alerti/packing-orders.jpg", alt: "Two people packing an online order in a small business workspace", credit: "Kampus Production", source: "https://www.pexels.com/photo/couple-packing-products-together-7289732/" },
  products: { src: "/images/alerti/product-shelves.jpg", alt: "An assortment of products displayed on shop shelves", credit: "Polina Tankilevitch", source: "https://www.pexels.com/photo/beauty-products-on-shelves-3735625/" },
  prices: { src: "/images/alerti/laptop-notebook.jpg", alt: "A laptop showing charts beside a notebook", credit: "Nataliya Vaitkevich", source: "https://www.pexels.com/photo/a-notebook-beside-a-laptop-with-graphs-6120209/" },
  stock: { src: "/images/alerti/product-shelves.jpg", alt: "An assortment of products displayed on shop shelves", credit: "Polina Tankilevitch", source: "https://www.pexels.com/photo/beauty-products-on-shelves-3735625/" },
  insights: { src: "/images/alerti/laptop-notebook.jpg", alt: "A laptop showing charts beside a notebook", credit: "Nataliya Vaitkevich", source: "https://www.pexels.com/photo/a-notebook-beside-a-laptop-with-graphs-6120209/" },
  alerts: { src: "/images/alerti/online-order.jpg", alt: "People preparing an online order beside a laptop", credit: "Kampus Production", source: "https://www.pexels.com/photo/woman-sitting-at-the-table-and-packing-orders-7857532/" },
  schedules: { src: "/images/alerti/laptop-notebook.jpg", alt: "A laptop showing charts beside a notebook", credit: "Nataliya Vaitkevich", source: "https://www.pexels.com/photo/a-notebook-beside-a-laptop-with-graphs-6120209/" },
};

/* every title carries one italic accent word, exactly as the portfolio's do */
const TITLE: Record<string, [string, string]> = {
  stores: ["A closer view of", "storefronts."],
  products: ["Products, in", "perspective."],
  prices: ["See how prices", "move."],
  stock: ["Know when availability", "changes."],
  insights: ["More context,", "less noise."],
  alerts: ["The update, when it", "matters."],
  schedules: ["Checks that fit", "your rhythm."],
};

/* the gradient scenes, cycled so the row never repeats an art twice */
const ART = ["panes", "orb", "window", "slabs", "hill", "tote", "panes"] as const;

/* the reference board's fan: pink at the foot, climbing to electric blue, then mint */
const PANE_COLORS = [
  "linear-gradient(196deg, #ffd0dc, #ff9fb8 54%, #ffd8bc)",
  "linear-gradient(196deg, #ffe0e8, #ffb3c8 54%, #ffd0b4)",
  "linear-gradient(196deg, #dcd3ff, #b9c9ff 54%, #ffc9de)",
  "linear-gradient(196deg, #94c5ff, #2b8ef5 54%, #0573e5)",
  "linear-gradient(196deg, #48a2ff, #0573e5 54%, #2f7de0)",
  "linear-gradient(196deg, #7fc4ff, #2b8ef5 54%, #7ee7cf)",
  "linear-gradient(196deg, #cdeaff, #9fe8d8 54%, #e9f8bf)",
];

function Scene({ kind }: { kind: (typeof ART)[number] }) {
  if (kind === "tote")
    return (
      <span className="at-art at-art--tote" aria-hidden="true">
        <svg viewBox="0 0 220 220" preserveAspectRatio="xMaxYMax meet">
          <defs>
            <linearGradient id="atTote" x1=".06" y1=".1" x2="1" y2="1">
              <stop offset="0" stopColor="#ffa8c6" />
              <stop offset=".3" stopColor="#ffbed6" />
              <stop offset=".55" stopColor="#f3d3f3" />
              <stop offset=".78" stopColor="#d5ddff" />
              <stop offset="1" stopColor="#b9e8fb" />
            </linearGradient>
            <linearGradient id="atToteH" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#ffb5cd" />
              <stop offset=".5" stopColor="#e8d8ff" />
              <stop offset="1" stopColor="#c3e9fc" />
            </linearGradient>
          </defs>
          <path d="M78 96V74a36 36 0 0 1 72 0v22" fill="none" stroke="url(#atToteH)" strokeWidth="10" strokeLinecap="round" opacity=".95" />
          <path d="M36 96c0-5 4-9 9-9h140c5 0 9 4 9 9l-9 92c-.6 6-5.6 10-11.6 10H58.6c-6 0-11-4-11.6-10z" fill="url(#atTote)" />
          <path d="M74 96c3 34 4 66 2 100" stroke="#fff" strokeOpacity=".3" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M150 96c-2 34-1 66 2 100" stroke="#fff" strokeOpacity=".22" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </span>
    );
  if (kind === "orb")
    return (
      <span className="at-art at-art--orb" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs>
            <radialGradient id="atOrb" cx=".38" cy=".3" r=".82">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".32" stopColor="#f6e9ff" />
              <stop offset=".58" stopColor="#e6b7e8" />
              <stop offset=".8" stopColor="#cfa6f5" />
              <stop offset="1" stopColor="#a8bcff" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="58" fill="url(#atOrb)" />
          <ellipse cx="40" cy="27" rx="17" ry="10" fill="#fff" opacity=".9" transform="rotate(-20 40 27)" />
          <ellipse cx="36" cy="25" rx="7" ry="4" fill="#fff" transform="rotate(-20 36 25)" />
          <circle cx="60" cy="60" r="57" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" />
          <path d="M104 78a52 52 0 0 1-30 22" stroke="#fff" strokeOpacity=".45" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      </span>
    );
  if (kind === "slabs")
    return (
      <span className="at-art at-art--slabs" aria-hidden="true">
        <i /><i /><i />
      </span>
    );
  if (kind === "hill")
    return (
      <span className="at-art at-art--hill" aria-hidden="true">
        <i /><b />
      </span>
    );
  if (kind === "panes")
    return (
      <span className="at-art at-art--panes" aria-hidden="true">
        {PANE_COLORS.map((colors, i) => (
          <i key={i} style={{ background: colors, right: `calc(-14% + ${i * 6.4}%)`, top: `calc(2% + ${i * 6.2}%)`, opacity: 0.5 + i * 0.075 }} />
        ))}
      </span>
    );
  return <span className={`at-art at-art--${kind}`} aria-hidden="true" />;
}

export default function FeaturePage() {
  const { slug } = useParams();
  const index = ALERTI_TOPICS.findIndex((topic) => topic.slug === slug);
  const topic = index >= 0 ? ALERTI_TOPICS[index] : undefined;
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [slug]);

  if (!topic) {
    return (
      <main className="alerti-topic-notfound">
        <h1>Page not found.</h1>
        <Link to="/alerti">Return to alerti</Link>
      </main>
    );
  }

  const next = ALERTI_TOPICS[(index + 1) % ALERTI_TOPICS.length];
  const photo = PHOTOS[topic.slug];
  const [line1, line2] = TITLE[topic.slug] ?? [topic.title, ""];

  return (
    <div className="alerti-topic-page">
      <header className="alerti-topic-nav">
        <Link className="alerti-topic-brand" to="/alerti">alerti <small>BY ATHERVA</small></Link>
        <nav aria-label="Alerti navigation">
          <Link to="/alerti#alerti-features">Features</Link>
          <Link to="/alerti/app/crew">crew</Link>
          <Link to="/alerti/app">Workspace</Link>
        </nav>
        <Link className="alerti-topic-back" to="/">Atherva ↗</Link>
      </header>

      <main>
        {/* ── hero: index, editorial title, lead, actions ───────────── */}
        <section className="alerti-topic-hero">
          <div className="alerti-topic-hero__copy">
            <Link to="/alerti#alerti-features" className="alerti-topic-crumb">← ALL FEATURES</Link>
            <p className="alerti-topic-index">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {topic.label} · planned
            </p>
            <h1>
              {line1}{" "}
              <em>{line2}</em>
            </h1>
            <p className="alerti-topic-lead">{topic.summary}</p>
            <div className="alerti-topic-actions">
              <Link to="/alerti/app" className="alerti-topic-button">
                Explore the preview
                <span className="alerti-topic-go" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
                </span>
              </Link>
              <Link to="/alerti/app/crew" className="alerti-topic-quiet">Ask crew ↗</Link>
            </div>
            <p className="alerti-topic-disclaimer">In development · no live monitoring or actions are connected.</p>
          </div>

          <figure className="alerti-topic-photo">
            <img src={photo.src} alt={photo.alt} />
            <figcaption>Illustrative stock photo · <a href={photo.source} target="_blank" rel="noreferrer">{photo.credit} / Pexels ↗</a></figcaption>
          </figure>
        </section>

        {/* ── the seven features as gradient-art cards ──────────────── */}
        <section className="alerti-topic-board" aria-labelledby="alerti-topic-board-title">
          <div className="alerti-topic-board__head">
            <div>
              <span className="alerti-topic-kicker">The Alerti vision · 7 planned features</span>
              <h2 id="alerti-topic-board-title">One product.<br /><em>Every angle.</em></h2>
            </div>
            <p>Seven planned capabilities, each with its own page: what it is, how it is intended to work and what is not connected yet.</p>
          </div>
          <div className="alerti-topic-grid">
            {ALERTI_TOPICS.map((item, i) => (
              <Link
                to={`/alerti/features/${item.slug}`}
                key={item.slug}
                className={`at-card${item.slug === topic.slug ? " is-current" : ""}`}
                aria-current={item.slug === topic.slug ? "page" : undefined}
              >
                <Scene kind={ART[i % ART.length]} />
                <div className="at-card__body">
                  <span className="at-card__index">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="at-card__title">{TITLE[item.slug]?.[0]} <em>{TITLE[item.slug]?.[1]}</em></h3>
                  <p className="at-card__sum">{item.summary}</p>
                  <span className="at-card__go" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── the idea ─────────────────────────────────────────────── */}
        <section className="alerti-topic-detail">
          <div>
            <span className="alerti-topic-kicker">The idea</span>
            <h2>A little more clarity,<br /><em>by design.</em></h2>
          </div>
          <div>
            <p>{topic.detail}</p>
            <div className="alerti-topic-note">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.6v.6" /></svg>
              <span>Product capabilities, availability and timelines are not yet guaranteed.</span>
            </div>
          </div>
        </section>

        {/* ── how it is meant to work ──────────────────────────────── */}
        <section className="alerti-topic-steps">
          <div>
            <span className="alerti-topic-kicker">Looking ahead</span>
            <h2>How it’s intended to work.</h2>
            <p>These steps describe the planned experience, not functionality available today.</p>
          </div>
          <ol>
            {topic.steps.map((step, i) => (
              <li key={step}><span>{String(i + 1).padStart(2, "0")}</span><p>{step}</p></li>
            ))}
          </ol>
        </section>

        {/* ── honesty ──────────────────────────────────────────────── */}
        <section className="alerti-topic-trust" aria-labelledby="alerti-topic-trust-title">
          <div>
            <span className="alerti-topic-kicker">Open about the details</span>
            <h2 id="alerti-topic-trust-title">A clear picture of<br /><em>where things stand.</em></h2>
            <p>Alerti is in development. This page describes an intended experience, not a service that is already monitoring stores.</p>
          </div>
          <div className="alerti-topic-trust__cards">
            <article>
              <span className="alerti-topic-trust__num">01</span>
              <h3>Public information</h3>
              <p>The intended scope is publicly accessible Shopify product information. What is available will depend on each store.</p>
            </article>
            <article>
              <span className="alerti-topic-trust__num">02</span>
              <h3>Preview, not live data</h3>
              <p>No stores, schedules or alerts are connected here. Photos are illustrative and do not depict Alerti customers or product screens.</p>
            </article>
            <article>
              <span className="alerti-topic-trust__num">03</span>
              <h3>Questions for a person?</h3>
              <p>Availability and implementation details are still being developed. Ask the Atherva team if you need clarification.</p>
              <Link to="/contact" className="alerti-topic-trust__link">Contact the team ↗</Link>
            </article>
          </div>
        </section>

        {/* ── next feature ─────────────────────────────────────────── */}
        <section className="alerti-topic-next">
          <div>
            <span className="alerti-topic-kicker">Keep exploring</span>
            <h2>{next.label}.</h2>
            <p>Explore another part of the Alerti vision.</p>
          </div>
          <Link to={`/alerti/features/${next.slug}`}>
            Next feature
            <span className="alerti-topic-go" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
            </span>
          </Link>
        </section>
      </main>

      <footer className="alerti-topic-footer">
        <Link to="/alerti">alerti <span>by Atherva</span></Link>
        <div>
          <Link to="/alerti/app/crew">Meet crew</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/">Atherva ↗</Link>
        </div>
      </footer>
    </div>
  );
}
