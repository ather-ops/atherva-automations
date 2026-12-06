import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "./Icon";

/** A lightweight scroll navigation; the full site navigation remains available. */
export default function GlassIsland() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  /* Alerti ships its own island (src/alerti/AlertiIsland.tsx), which is
     richer and covers every Alerti route. This one stays for the main site
     only, so the two can never stack again. */
  const alerti = pathname.startsWith("/alerti");
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 180);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  if (!visible || alerti) return null;
  const links = [{ to: "/alerti", label: "alerti" }, { to: "/alerti#alerti-features", label: "Features" }, { to: "/alerti/app", label: "Workspace" }, { to: "/alerti/app/crew", label: "crew" }];
  return <div className="glass-island-wrap"><nav className="glass-island" aria-label="Alerti quick navigation"><Link className="glass-island__mark" to="/alerti" aria-label="Alerti home"><Icon name="spark" size={15} /></Link><div className="glass-island__links">{links.map(link => <Link key={link.to} to={link.to} aria-current={pathname === link.to ? "page" : undefined}>{link.label}</Link>)}</div></nav></div>;
}
