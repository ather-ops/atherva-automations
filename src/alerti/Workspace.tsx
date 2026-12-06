import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import { Icon, type IconName } from "../components/Icon";

const nav: { label: string; to: string; icon: IconName; end?: boolean }[] = [
  { label: "Overview", to: "/alerti/app", icon: "dashboard", end: true },
  { label: "Stores", to: "/alerti/app/stores", icon: "box" },
  { label: "Products", to: "/alerti/app/products", icon: "document" },
  { label: "Alerts", to: "/alerti/app/alerts", icon: "bell" },
  { label: "Monitoring Schedule", to: "/alerti/app/schedule", icon: "clock" },
  { label: "Recipients", to: "/alerti/app/recipients", icon: "users" },
  { label: "Settings", to: "/alerti/app/settings", icon: "settings" },
  { label: "crew Assistant", to: "/alerti/app/crew", icon: "spark" },
];
export function Workspace() {
  return <div className="awork"><aside className="awork-sidebar"><Link className="awork-brand" to="/alerti"><img src="/images/alerti-clock-transparent.png" alt="" /><span><strong>alerti</strong><small>BY ATHERVA</small></span></Link><div className="awork-sidebar__label">WORKSPACE <span>PREVIEW</span></div><nav className="awork-nav" aria-label="Alerti workspace"><span className="awork-nav__heading">MONITORING</span>{nav.slice(0, 6).map(item => <NavLink key={item.to} to={item.to} end={item.end} className={({isActive}) => isActive ? "is-active" : ""}><span className="awork-nav__icon"><Icon name={item.icon} size={17} /></span><span>{item.label}</span></NavLink>)}<span className="awork-nav__heading awork-nav__heading--tools">WORKSPACE</span>{nav.slice(6).map(item => <NavLink key={item.to} to={item.to} end={item.end} className={({isActive}) => isActive ? "is-active" : ""}><span className="awork-nav__icon"><Icon name={item.icon} size={17} /></span><span>{item.label}</span></NavLink>)}</nav><div className="awork-sidebar__bottom"><span><i /> PREVIEW MODE</span><p>Not connected to live monitoring.</p><Link to="/alerti">← Back to Alerti</Link></div></aside><main className="awork-main"><Outlet /></main></div>;
}
export function WorkspacePlaceholder() {
  const { pathname } = useLocation();
  const active = nav.find(item => item.to === pathname) ?? nav[0];
  const overview = active.label === "Overview";
  return <section className="awork-placeholder"><div className="awork-placeholder__top"><div><span className="crew-overline">ALERTI WORKSPACE</span><h1>{active.label}<span>.</span></h1><p>{overview ? "A clearer view of the changes that matter." : `Explore the planned ${active.label.toLowerCase()} experience.`}</p></div><span className="awork-preview-pill"><i /> Preview workspace</span></div><div className="awork-notice"><Icon name="info" size={19} /><p><strong>You're viewing a frontend preview.</strong> No stores, products, alerts, schedules or settings are connected or active.</p></div>{overview ? <><div className="awork-cards">{[{ icon: "box" as const, title: "Stores & products", text: "A future home for your monitored Shopify catalogs." },{ icon: "bell" as const, title: "Changes & alerts", text: "Planned price, stock and product change notifications." },{ icon: "spark" as const, title: "Meet crew", text: "Explore how your future assistant can help you get set up." }].map(card => <article key={card.title}><Icon name={card.icon} size={22} /><h2>{card.title}</h2><p>{card.text}</p></article>)}</div><Link className="awork-cta" to="/alerti/app/crew">Talk to crew <Icon name="arrow" size={16} /></Link></> : <div className="awork-empty"><Icon name={active.icon} size={26} /><h2>Coming in a future release</h2><p>{active.label} is not connected in this preview. No live data is shown and no changes can be made.</p><Link to="/alerti/app/crew">Ask crew about this <Icon name="arrow" size={14} /></Link></div>}</section>;
}
