import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useOutletContext, useSearchParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import ProjectDownload from "../components/ProjectDownload";
import FeaturedProjects from "../components/FeaturedProjects";
import { Icon, type IconName } from "../components/Icon";
import { MiniCover, ReportPreview, ExportPreview } from "../components/StoryVisuals";
import { COMPANY, DEMOS, MESSAGE_TEMPLATES, SITE_FAQS, TOOLS } from "../lib/site";
import { BLUEPRINTS } from "../lib/insights";
import { PROJECT_DEMOS } from "../lib/projectDemos";
import { downloadText } from "../utils/download";
import { FreeTrial, TrustBand } from "../components/TrialTrust";
import gardenArt from "../../public/images/sky-garden.svg";
import cloudsArt from "../../public/images/cloudscape.svg";

const CAPABILITIES: { title: string; text: string; to: string; status: string; icon: IconName; demo?: string }[] = [
  { title: "Data Analysis", text: "Turn scattered numbers into a story you can understand and act on.", to: "/services/data-analysis", status: "Available now", icon: "chart" },
  { title: "Dashboard Building", text: "See the whole picture in a private Streamlit web app built around your questions.", to: "/services/dashboard-building", status: "Available now", icon: "dashboard" },
  { title: "Business Reporting", text: "Weekly or monthly PDF reports that explain your performance and next steps.", to: "/services/business-reporting", status: "Available now", icon: "document" },
  { title: "SQL Analytics", text: "Query-based insights from structured records, delivered as CSV exports and a summary PDF.", to: "/services/sql-analytics", status: "Available now", icon: "database" },
  { title: "Marketing Intelligence", text: "Connect the dots between your campaigns, customers and sales.", to: "/services/marketing-intelligence", status: "Available now", icon: "target" },
  { title: "AI Agents", text: "A helping hand for the repeatable work. More room for the work you love.", to: "/services/ai-agents", status: "Available now", icon: "bot" },
  { title: "RAG & Search", text: "Make your knowledge useful. Find the right passage, not another rabbit hole.", to: "/services/rag-search", status: "Available now", icon: "search" },
  { title: "Machine Learning", text: "Look ahead with thoughtful models and a clearer sense of possibility.", to: "/services/machine-learning", status: "Available now", icon: "network" },
];

function QuestionDemo() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [working, setWorking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!question.trim() || working) return;
    setWorking(true);
    // This is a local demonstration, not a live AI inference or a customer-data query.
    const response = /customer|repeat|return/.test(question.toLowerCase())
      ? "Start by comparing new and returning customers. Review purchase frequency, order value and the time between visits. Those are useful questions for your first analysis."
      : /sale|revenue|grow|product/.test(question.toLowerCase())
        ? "Start with revenue by product, average order value and repeat purchases. Compare equal periods, then explore which changes explain the overall trend."
        : "Start with one measurable question, an agreed time period and the records you already have. An analyst can then check what the data supports and explain the next step.";
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { timer.current = null; setResult(response); setWorking(false); }, 450);
  };

  return <div className="question-demo">
    <span className="question-demo__icon"><Icon name="spark" size={26} /></span>
    <h3>Start with a question.</h3>
    <p>No jargon. Just what you want to know.</p>
    <form onSubmit={submit} className="question-demo__form">
      <input required disabled={working} maxLength={240} value={question} onChange={(event) => { setQuestion(event.target.value); setResult(""); }} placeholder="What is driving my sales?" aria-label="Try a sample business question" />
      <button type="submit" disabled={working} aria-label="Show a sample analysis approach"><Icon name={working ? "clock" : "arrow"} size={18} /></button>
    </form>
    <div className="question-demo__suggestions">{["Sales growth", "Repeat customers"].map((item) => <button key={item} type="button" disabled={working} onClick={() => { setQuestion(item); setResult(""); }}><Icon name={item === "Sales growth" ? "chart" : "users"} size={12} />{item}</button>)}</div>
    <div className="question-demo__result" role="status">{result ? <><p>{result}</p><span>Illustrative approach, not an analysis of your data.</span></> : <span>Try the demo. No business data is uploaded.</span>}</div>
  </div>;
}

function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="g-faq g-container" id="questions">
    <div className="g-faq__intro"><h2>Frequently asked<br />questions</h2><p>Something else on your mind?<br />We're at <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p></div>
    <div className="g-faq__list">{SITE_FAQS.slice(0, 8).map((faq, index) => <div className={`g-faq__item ${open === index ? "is-open" : ""}`} key={faq.q}>
      <h3><button type="button" aria-expanded={open === index} aria-controls={`home-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{faq.q}<Icon name="chevron" size={16} /></button></h3>
      <div id={`home-faq-${index}`} className="g-faq__answer" hidden={open !== index}><p>{faq.a}</p></div>
    </div>)}</div>
  </section>;
}

function GalacticBand() {
  const stats = [
    { value: "2026", label: "Founded in India" },
    { value: "1 day", label: "Reply, every enquiry" },
    { value: "100%", label: "Human-reviewed read-outs" },
    { value: "0", label: "Logins your team must learn" },
  ];
  return (
    <section className="g-galaxy" aria-label="Why businesses choose Atherva Automations">
      <div className="g-galaxy__stars" aria-hidden="true" />
      <div className="g-galaxy__orb g-galaxy__orb--a" aria-hidden="true" />
      <div className="g-galaxy__orb g-galaxy__orb--b" aria-hidden="true" />
      <div className="g-container g-galaxy__inner">
        <Reveal>
          <p className="g-galaxy__eyebrow">From India to everywhere</p>
          <h2>A galactic view<br />of your business.</h2>
          <p className="g-galaxy__lede">One clear picture built from everything you already collect — then a written read-out that says what it means and what to do next.</p>
        </Reveal>
        <div className="g-galaxy__stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <div className="g-galaxy__stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="g-galaxy__chips">
          {["You own your data", "Every step logged", "Plain English, always"].map((chip) => (
            <span key={chip}><Icon name="check" size={13} />{chip}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactChannels({ onAsk }: { onAsk: () => void }) {
  const [copied, setCopied] = useState(false);
  const template = MESSAGE_TEMPLATES[0];
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
    } catch {
      /* clipboard unavailable — the address is visible to copy manually */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="g-channels g-container" aria-label="Ways to reach the team">
      <Reveal>
        <h2>Talk to a human<br />in one tap.</h2>
        <p className="g-channels__intro">No forms that vanish, no sales maze. Pick a channel — the message is already written for you.</p>
      </Reveal>
      <div className="g-channels__grid g-channels__grid--two">
        <Reveal delay={0}>
          <article className="g-channel">
            <span className="g-channel__icon"><Icon name="mail" size={19} /></span>
            <h3>Email us</h3>
            <p className="g-channel__meta">{COMPANY.email} · replies in 1 business day</p>
            <p className="g-channel__template">“{template.body}”</p>
            <div className="g-channel__row">
              <a className="button button-primary" href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(template.subject)}&body=${encodeURIComponent(template.body)}`}>Write an email</a>
              <button type="button" className="g-channel__copy" onClick={copyEmail}>{copied ? "Copied" : "Copy address"}</button>
            </div>
          </article>
        </Reveal>
        <Reveal delay={90}>
          <article className="g-channel">
            <span className="g-channel__icon"><Icon name="bot" size={19} /></span>
            <h3>Alyxa, on this site</h3>
            <p className="g-channel__meta">Instant answers · stays in your browser</p>
            <p className="g-channel__template">Ask about our services, delivery times, revisions or privacy terms. Alyxa explains our published policy and points you to a person when needed.</p>
            <button type="button" className="button button-outline" onClick={onAsk}>Ask Alyxa <Icon name="arrow" size={14} /></button>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash !== "#marketify") return;
    const frame = requestAnimationFrame(() => document.getElementById("marketify")?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  const { openAlyxa } = useOutletContext<{ openAlyxa: () => void }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedProject = PROJECT_DEMOS.find((project) => project.id === searchParams.get("demo"));
  const selectProject = (id: string) => setSearchParams((current) => {
    const next = new URLSearchParams(current);
    next.set("demo", id);
    return next;
  }, { replace: true });
  const closeDownload = () => setSearchParams((current) => {
    const next = new URLSearchParams(current);
    next.delete("demo");
    return next;
  }, { replace: true });
  const [period, setPeriod] = useState(0);
  const [downloaded, setDownloaded] = useState(false);
  const [story, setStory] = useState(0);
  const current = BLUEPRINTS[story];
  const exportSample = () => {
    downloadText("atherva-sample-analysis.csv", "Source,Illustrative sample data only\nMonth,Revenue\nJanuary,28400\nFebruary,31200\nMarch,30800\nApril,37600\nMay,42100\nJune,48210", "text/csv;charset=utf-8");
    setDownloaded(true);
  };

  return <>
    <section className="g-hero" aria-labelledby="g-hero-title">
      <div className="g-hero__visual" aria-hidden="true"><img src={gardenArt} width="1200" height="1040" fetchPriority="high" alt="" /><div className="g-hero__art-title">The art<br />of growing.</div></div>
      <div className="g-container g-hero__inner">
        <div className="g-hero__copy">
          <span className="g-hero__symbol" aria-hidden="true">a<span>.</span></span>
          <h1 id="g-hero-title"><span className="g-hero__name">Atherva Automations</span>Less guesswork.<br />More possibility.</h1>
          <p>Your data has a story. The Atherva Automations team turns it into clear insights, working automations and practical next steps, so you can get back to growing your business.</p>
          <div className="g-hero__actions"><button className="button button-primary" type="button" onClick={() => document.getElementById("trial")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>Start 3-7 day free trial <Icon name="arrow" size={14} /></button><button className="button button-outline" type="button" onClick={() => selectProject(PROJECT_DEMOS[0].id)}><Icon name="download" size={15} />Download project demos</button></div>
          <div className="g-hero__project-links" aria-label="Choose a project presentation">{PROJECT_DEMOS.map((project) => <button type="button" key={project.id} onClick={() => selectProject(project.id)}>{project.title}<span>PPTX</span></button>)}</div>
        </div>
      </div>
    </section>

    <section className="g-capabilities" id="capabilities" aria-label="Our services and capabilities">
      <div className="g-container">
        <div className="g-capabilities__heading"><p>A little clarity. A world of possibilities.</p><Link to="/services">Explore our services <Icon name="arrow" size={15} /></Link></div>
        <div className="g-capabilities__grid">{CAPABILITIES.map((item, index) => <Reveal key={item.title} delay={(index % 2) * 70}><div className="capability-link"><span className="capability-link__cover"><MiniCover variant={index} /></span><span className="capability-link__copy"><span className="capability-link__status">{item.status}</span><h2>{item.title}</h2><p>{item.text}</p>{item.demo && <a className="capability-link__demo" href={item.demo} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Try live demo <Icon name="arrowUp" size={12} /></a>}<Link to={item.to} className="capability-link__more">Learn more <Icon className="capability-link__arrow" name="arrowUp" size={16} /></Link></span></div></Reveal>)}</div>
      </div>
      <div className="g-clouds" aria-hidden="true"><img src={cloudsArt} width="1600" height="600" loading="lazy" alt="" /></div>
    </section>

    <section className="g-demos" id="demos" aria-label="Project presentations by the Atherva Automations team">
      <div className="g-container">
        <Reveal>
          <div className="g-demos__head">
            <div>
              <h2>Project presentations, built by our team.</h2>
              <p>Explore four PowerPoint presentations of our work, hosted on MediaFire.</p>
            </div>
            <span className="g-demos__live"><i />4 project presentations</span>
          </div>
        </Reveal>
        <div className="g-demos__grid">
          {DEMOS.map((demo, i) => {
            const Glyph = ({ className }: { className?: string }) => <Icon name={demo.icon as IconName} className={className} />;
            return (
              <Reveal key={demo.url} delay={(i % 2) * 80}>
                <a className="demo-card" href={demo.url} target="_blank" rel="noopener noreferrer">
                  <div className="demo-card__top">
                    <span className="demo-card__icon"><Glyph className="h-5 w-5" /></span>
                    <span className="demo-card__tag">{demo.tag}</span>
                  </div>
                  <h3>{demo.title}</h3>
                  <p>{demo.desc}</p>
                  <div className="demo-card__foot">
                    <span>{demo.host}</span>
                    <span className="demo-card__open">Open presentation <Icon name="arrowUp" size={12} /></span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    <FeaturedProjects />

    <MarketifySection />

    <section className="g-breathing-room">
      <div className="g-container"><p className="g-tool-intro">A fresh perspective on the tools you already use.</p><div className="g-tool-logos">{TOOLS.map((tool, index) => <span key={tool.brand}><Icon name={(["sheet", "box", "clock", "mail", "target", "chart", "network", "network", "network", "bot", "database", "bot", "users"] as IconName[])[index]} size={22} />{tool.name}</span>)}</div><p className="g-tool-note">Analysis starts with your exports. No platform migration required.</p>
        <Reveal><h2 className="g-grand-title">Big-picture thinking.<br />Small-business simple.</h2></Reveal>
      </div>
    </section>

    <section className="g-process g-container" id="how-it-works">
      <div className="g-process__row">
        <Reveal className="g-process__visual g-process__visual--question"><QuestionDemo /></Reveal>
        <Reveal className="g-process__copy"><span className="g-stage-label"><Icon name="spark" size={13} />DISCOVER</span><h2>Skip the spreadsheet maze.<br />Find your starting point.</h2><ul><li><Icon name="sheet" size={17} />Start with the data you already have</li><li><Icon name="target" size={17} />Focus on one question that matters</li><li><Icon name="users" size={17} />A real analyst, not another tool to learn</li></ul><Link to="/services/data-analysis" className="button button-primary">Explore Data Analysis <Icon name="arrow" size={14} /></Link></Reveal>
      </div>

      <div className="g-process__row g-process__row--reverse">
        <Reveal className="g-process__copy"><span className="g-stage-label g-stage-label--orange"><Icon name="chart" size={13} />UNDERSTAND</span><h2>A clearer view,<br />in every direction.</h2><p>Not just more charts. The right ones, with the story behind them.</p><ul><li><Icon name="chart" size={17} />Explore trends, customers and performance</li><li><Icon name="document" size={17} />Get findings explained in plain English</li><li><Icon name="shield" size={17} />Know the limits as well as the opportunities</li></ul><Link to="/platform" className="button button-orange">See the dashboard <Icon name="arrow" size={14} /></Link></Reveal>
        <Reveal className="g-process__visual g-process__visual--report"><div className="report-period" role="group" aria-label="Sample report period">{["This month", "This quarter"].map((label, index) => <button key={label} aria-pressed={period === index} type="button" onClick={() => setPeriod(index)}>{label}</button>)}</div><ReportPreview period={period} /></Reveal>
      </div>

      <div className="g-process__row">
        <Reveal className="g-process__visual g-process__visual--export"><ExportPreview downloaded={downloaded} onDownload={exportSample} /></Reveal>
        <Reveal className="g-process__copy"><span className="g-stage-label g-stage-label--pink"><Icon name="send" size={13} />PUT IT TO WORK</span><h2>Useful answers.<br />Wherever you need them.</h2><ul><li><Icon name="download" size={17} />A dashboard and read-out you can keep</li><li><Icon name="users" size={17} />A walkthrough for you and your team</li><li><Icon name="document" size={17} />A documented process, not a black box</li></ul><button type="button" className="button button-pink" onClick={exportSample}>{downloaded ? "Download again" : "Try a sample export"}<Icon name={downloaded ? "check" : "download"} size={14} /></button></Reveal>
      </div>
    </section>

    <GalacticBand />

    <section className="g-perspectives">
      <div className="g-perspectives__wordmark" aria-hidden="true">atherva automations</div>
      <div className="g-container"><Reveal><h2>Every business has a story.<br />Let's understand yours.</h2><p className="g-perspectives__intro">Explore an engagement blueprint, not a made-up success story.</p></Reveal>
        <div className="blueprint-slide" key={current.slug} aria-live="polite"><div className="blueprint-slide__cover" aria-hidden="true"><MiniCover variant={story} /></div><div className="blueprint-slide__copy"><span className="g-stage-label">ILLUSTRATIVE BLUEPRINT / {current.sector.toUpperCase()}</span><h3>{current.title}</h3><p>{current.situation}</p><Link to={`/work/${current.slug}`} className="g-text-link">Explore this blueprint <Icon name="arrow" size={15} /></Link></div></div>
        <div className="blueprint-controls"><button type="button" onClick={() => setStory((value) => (value + BLUEPRINTS.length - 1) % BLUEPRINTS.length)} aria-label="Previous business blueprint"><Icon name="left" size={17} /></button><span>{String(story + 1).padStart(2, "0")} / {String(BLUEPRINTS.length).padStart(2, "0")}</span><button type="button" onClick={() => setStory((value) => (value + 1) % BLUEPRINTS.length)} aria-label="Next business blueprint"><Icon name="arrow" size={17} /></button></div>
      </div>
    </section>

    <TrustBand />

    <FreeTrial />

    <ContactChannels onAsk={openAlyxa} />

    <Faq />

    <section className="g-final">
      <div className="g-final__sky" aria-hidden="true"><img src={cloudsArt} width="1600" height="600" loading="lazy" alt="" /></div>
      <div className="g-final__inner"><h2>Your next big idea<br />deserves a clearer picture.</h2><p>Start with your data. See where it takes you.</p><Link to="/contact" className="button button-white">Let's find out <Icon name="arrow" size={15} /></Link><button type="button" className="g-final__alyxa" onClick={openAlyxa}><Icon name="bot" size={17} />Or ask Alyxa where to start</button></div>
    </section>
    {selectedProject && <ProjectDownload key={selectedProject.id} project={selectedProject} onSelect={selectProject} onClose={closeDownload} />}
  </>;
}

const MARKETIFY_AGENTS = [
  ["01", "Marketing manager", "Coordinates tasks, agents and approvals around a shared objective."],
  ["02", "Research & strategy", "Explore the market, audience and competitors, then shape a campaign plan."],
  ["03", "Content creation", "Develop brand-aware posts, newsletters and content calendars."],
  ["04", "Social & email", "Plan approved publishing and newsletters through supported integrations."],
  ["05", "Campaign management", "Bring channels, tasks and schedules together in one workflow."],
  ["06", "Analytics", "Learn from available performance data and suggest improvements."],
];

function MarketifySection() {
  return <section className="marketify-story" id="marketify" aria-labelledby="marketify-story-title">
    <div className="marketify-story__inner">
      <div className="marketify-story__hero">
        <div><span className="marketify-story__eyebrow"><i /> OPEN-SOURCE PROJECT · IN DEVELOPMENT</span><h2 id="marketify-story-title">Meet Marketify<span>.</span><br />Marketing, working together.</h2><p>Marketify is Atherva Automations’ vision for an open-source, multi-agent AI marketing platform. The goal: bring research, strategy, content, campaigns and insights into one coordinated workflow.</p><button type="button" onClick={() => window.dispatchEvent(new Event("marketify:open"))}>Help shape Marketify <Icon name="arrow" size={16} /></button></div>
        <div className="marketify-story__mark"><img src="/images/marketify-logo.jpg" alt="Marketify M logo" /><span>MARKETIFY<br /><small>BY ATHERVA AUTOMATIONS</small></span></div>
      </div>
      <div className="marketify-story__intro"><span>THE IDEA</span><h3>Less busywork.<br />More room for big ideas.</h3><p>Share your brand, audience, goals and voice. Marketify is being designed to coordinate specialized agents around the repetitive work of digital marketing—with people reviewing and approving content before execution.</p></div>
      <div className="marketify-story__agents">{MARKETIFY_AGENTS.map(([number, title, text]) => <article key={number}><span>{number}</span><h4>{title}</h4><p>{text}</p></article>)}</div>
      <div className="marketify-story__workflow"><div><span>THE PLANNED WORKFLOW</span><h3>From a brief to better decisions.</h3><p>Start with a goal. Research and plan, create content, review and approve, then execute through connected tools and learn from real results.</p></div><div className="marketify-story__steps" aria-label="Planned workflow">{["Brief", "Research", "Strategy", "Create", "Approve", "Execute", "Learn"].map((step, i) => <span key={step}><small>{String(i + 1).padStart(2, "0")}</small>{step}</span>)}</div></div>
      <div className="marketify-story__details"><div><span>WHAT IT'S FOR</span><h3>Built for marketing operations.</h3><p>The vision includes brand profiles, content calendars, campaign coordination and performance reporting, with a modular, customizable open-source approach.</p></div><div><span>IMPORTANT BOUNDARIES</span><h3>Human judgment stays in the loop.</h3><p>Marketify is not intended as a CRM, lead-generation or mass-email tool. Publishing and analytics depend on platform permissions and integrations; emails are for opted-in audiences.</p></div><div><span>THE ROAD AHEAD</span><h3>Designed to grow openly.</h3><p>The proposed stack includes Python, FastAPI and PostgreSQL, with agent tools, retrieval and additional integrations planned as needed. Features, supported platforms and timelines are not yet guaranteed.</p></div></div>
      <p className="marketify-story__note">Marketify is in development. Agent workflows, integrations and dashboard capabilities described here are plans, not claims of a currently available product.</p>
    </div>
  </section>;
}
