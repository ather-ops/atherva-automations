import { Link, useOutletContext, useSearchParams } from "react-router-dom";
import { Icon, type IconName } from "../components/Icon";
import ProjectDownload from "../components/ProjectDownload";
import { PROJECT_DEMOS } from "../lib/projectDemos";
import clouds from "../../public/images/cloudscape.svg";
import "../refresh.css";

const benefits: { icon: IconName; title: string; text: string; to: string }[] = [
  { icon: "shield", title: "Your data, respected", text: "We start with the information relevant to your project, not your passwords.", to: "/security" },
  { icon: "chart", title: "Clarity over complexity", text: "Understand the story behind your numbers with practical, focused analysis.", to: "/services/data-analysis" },
  { icon: "users", title: "A human in the loop", text: "Work with a real team that explains the findings and their limitations.", to: "/about" },
  { icon: "dashboard", title: "Dashboards that make sense", text: "See the measures that matter to your business in one focused view.", to: "/services/dashboard-building" },
  { icon: "document", title: "A clear plan, in writing", text: "Discuss scope, timing and deliverables before the work begins.", to: "/engagements" },
  { icon: "spark", title: "AI with a purpose", text: "Explore thoughtful automation built around a real business need.", to: "/services/ai-agents" },
];

const services: { icon: IconName; title: string; text: string; to: string; label: string }[] = [
  { icon: "chart", title: "Data analysis", text: "Turn your business data into clear findings and useful next steps.", to: "/services/data-analysis", label: "UNDERSTAND" },
  { icon: "dashboard", title: "Dashboard building", text: "Bring the right metrics together in a view designed for your questions.", to: "/services/dashboard-building", label: "VISUALISE" },
  { icon: "bot", title: "AI & automation", text: "Make repetitive workflows simpler with considered, human-reviewed AI.", to: "/services/ai-agents", label: "AUTOMATE" },
  { icon: "database", title: "SQL analytics", text: "Find meaningful answers in your structured business records.", to: "/services/sql-analytics", label: "EXPLORE" },
];

function DashboardArt() {
  return <div className="rh-visual" aria-label="Illustration of a sample analytics dashboard">
    <div className="rh-visual__glow" />
    <div className="rh-panel rh-panel--small"><span className="rh-panel__icon"><Icon name="shield" size={17} /></span><div><small>YOUR DATA</small><strong>Thoughtfully handled</strong><span>Built around your needs</span></div></div>
    <div className="rh-panel rh-panel--main"><div className="rh-panel__top"><div><small>YOUR BUSINESS AT A GLANCE</small><strong>Insights overview</strong></div><span>Sample view</span></div><div className="rh-chart"><div className="rh-chart__line"><svg viewBox="0 0 300 95" preserveAspectRatio="none" aria-hidden="true"><path d="M0 77 C30 71 30 83 60 61 S105 68 130 49 S165 59 190 37 S222 46 245 24 S275 28 300 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></div></div><div className="rh-panel__bottom"><span>Clearer insights</span><span>Better decisions ↗</span></div></div>
    <div className="rh-panel rh-panel--bars"><small>PERFORMANCE</small><strong>See the bigger picture.</strong><div className="rh-bars" aria-hidden="true">{[35, 55, 42, 72, 57, 89, 76, 100].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><span>Illustrative data</span></div>
    <div className="rh-float-icon"><Icon name="spark" size={22} /></div>
  </div>;
}

export default function Home() {
  const { openAlyxa } = useOutletContext<{ openAlyxa: () => void }>();
  const [params, setParams] = useSearchParams();
  const selectedProject = PROJECT_DEMOS.find((project) => project.id === params.get("demo"));
  const selectProject = (id: string) => setParams((current) => { const next = new URLSearchParams(current); next.set("demo", id); return next; });
  const closeProject = () => setParams((current) => { const next = new URLSearchParams(current); next.delete("demo"); return next; });
  return <div className="rh-home">
    <section className="rh-hero">
      <div className="rh-hero__content">
        <span className="rh-eyebrow rh-eyebrow--light"><i /> SMARTER BUSINESS STARTS HERE</span>
        <h1>Make every decision<br /><span>with confidence.</span></h1>
        <p>Turn your data into clarity. Atherva brings together analysis, dashboards and thoughtful automation to help your business move forward.</p>
        <div className="rh-actions"><Link to="/contact" className="rh-button rh-button--white">START A PROJECT <Icon name="arrow" size={14} /></Link><button type="button" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} className="rh-button rh-button--outline">EXPLORE OUR WORK <Icon name="arrow" size={14} /></button></div>
      </div>
      <DashboardArt />
      <img className="rh-hero__clouds" src={clouds} alt="" aria-hidden="true" />
    </section>

    <section className="rh-section rh-benefits">
      <div className="rh-heading"><span className="rh-eyebrow">THE ATHERVA DIFFERENCE</span><h2>Why businesses choose clarity.</h2><p>Practical solutions, a straightforward process and people who care about getting it right.</p></div>
      <div className="rh-benefit-grid">{benefits.map((item, i) => <Link className={`rh-benefit ${i === 1 ? "rh-benefit--blue" : ""}`} to={item.to} key={item.title}><span className="rh-icon"><Icon name={item.icon} size={21} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="rh-card-arrow"><Icon name="arrowUp" size={16} /></span></Link>)}</div>
    </section>

    <section className="rh-proof rh-section">
      <div className="rh-heading"><span className="rh-eyebrow">BUILT FOR REAL BUSINESS</span><h2>Better questions. Better decisions.</h2><p>Good work starts with understanding your business, not making big promises about it.</p></div>
      <div className="rh-proof__grid"><div className="rh-proof__card"><span>01 / LISTEN</span><h3>Start with your question</h3><p>Tell us what you want to understand and what data you have available.</p></div><div className="rh-proof__center"><span className="rh-proof__badge"><Icon name="spark" size={18} /> THE ATHERVA APPROACH</span><h3>From scattered data<br />to a clearer picture.</h3><p>Thoughtful analysis. Honest conversations. Work you can use.</p><Link to="/engagements">See how we work <Icon name="arrow" size={15} /></Link></div><div className="rh-proof__card"><span>02 / DELIVER</span><h3>Make it useful</h3><p>Get a clear read-out, agreed deliverables and the context behind the numbers.</p></div></div>
      <div className="rh-proof__foot"><span><Icon name="shield" size={16} /> Data-conscious by design</span><span><Icon name="users" size={16} /> Human-reviewed work</span><span><Icon name="document" size={16} /> Scope agreed upfront</span></div>
    </section>

    <section className="rh-section" id="projects">
      <div className="rh-heading"><span className="rh-eyebrow">A CLOSER LOOK</span><h2>Explore the work.</h2><p>Four project presentations to help you get to know what we do. Each opens a PowerPoint file page on MediaFire.</p></div>
      <div className="rh-project-grid">{PROJECT_DEMOS.map((project, i) => <a className="rh-project" key={project.id} href={project.url} target="_blank" rel="noopener noreferrer"><div className={`rh-project__visual rh-project__visual--${i}`}><span className="rh-project__tile"><Icon name={project.icon} size={27} /><small>ATHERVA / PROJECT {String(i + 1).padStart(2, "0")}</small><strong>{project.title}</strong><span>PROJECT PRESENTATION <Icon name="arrowUp" size={13} /></span></span><span className="rh-project__orbit" /></div><div className="rh-project__body"><span>{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><strong>Open PowerPoint on MediaFire <Icon name="arrowUp" size={14} /></strong></div></a>)}</div>
    </section>

    <section className="rh-section rh-services">
      <div className="rh-heading"><span className="rh-eyebrow">WHAT WE DO</span><h2>Powerful ideas,<br />built for everyday business.</h2><p>From the first question to the final dashboard, choose the support that fits your next step.</p></div>
      <div className="rh-service-grid">{services.map((service) => <Link to={service.to} className="rh-service" key={service.title}><span className="rh-icon"><Icon name={service.icon} size={22} /></span><span className="rh-service__label">{service.label}</span><h3>{service.title}</h3><p>{service.text}</p><span className="rh-service__link">Explore service <Icon name="arrow" size={15} /></span></Link>)}</div>
      <div className="rh-center"><Link to="/services" className="rh-button rh-button--blue">ALL SERVICES <Icon name="arrow" size={14} /></Link></div>
    </section>

    <section className="rh-section rh-trust"><div><span className="rh-eyebrow">A BETTER WAY TO BEGIN</span><h2>Good work begins<br />with trust.</h2><p>No invented client results. No one-size-fits-all promises. Just a conversation about your goals, your data and what a useful project could look like.</p><Link to="/security" className="rh-text-link">Read about data & security <Icon name="arrow" size={15} /></Link></div><div className="rh-trust__list"><div><Icon name="check" size={18} /><span><strong>Clear scope</strong>Agree on the work before it starts.</span></div><div><Icon name="check" size={18} /><span><strong>Honest context</strong>Understand the limits as well as the insights.</span></div><div><Icon name="check" size={18} /><span><strong>People first</strong>Talk to a team, not just a dashboard.</span></div></div></section>

    <section className="rh-final"><img src={clouds} alt="" aria-hidden="true" /><div><span className="rh-final__icon"><Icon name="spark" size={20} /></span><h2>Your next good decision starts here.</h2><p>Have a question about your business? Let's find a clearer way forward, together.</p><div className="rh-actions"><Link to="/contact" className="rh-button rh-button--white">LET'S TALK <Icon name="arrow" size={14} /></Link><button type="button" className="rh-button rh-button--outline" onClick={openAlyxa}>ASK ALYXA <Icon name="arrow" size={14} /></button></div></div></section>
    {selectedProject && <ProjectDownload key={selectedProject.id} project={selectedProject} onSelect={selectProject} onClose={closeProject} />}
  </div>;
}
