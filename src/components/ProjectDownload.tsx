import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";
import { Icon } from "./Icon";
import { PROJECT_DEMOS, type ProjectDemo } from "../lib/projectDemos";

export default function ProjectDownload({ project, onSelect, onClose }: { project: ProjectDemo; onSelect: (id: string) => void; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [opened, setOpened] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const downloadRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (unlocked) downloadRef.current?.focus();
      else emailRef.current?.focus();
    }, 40);
    return () => window.clearTimeout(timer);
  }, [unlocked]);

  const unlock = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity() || !email.trim() || !consent) return;
    setEmail(email.trim());
    setUnlocked(true);
  };

  return <Modal title={`Download ${project.title}`} onClose={onClose}>
    <div className="project-download">
      <span className="project-download__eyebrow"><Icon name="document" size={14} /> OUR WORK / PROJECT PRESENTATIONS</span>
      <h2>See the analysis.<br />Keep the presentation.</h2>
      <p className="project-download__intro">Choose a project and enter your email to unlock its PowerPoint download.</p>

      <div className="project-download__choices" role="group" aria-label="Choose a project presentation">
        {PROJECT_DEMOS.map((item) => <button key={item.id} type="button" aria-pressed={project.id === item.id} onClick={() => onSelect(item.id)}>
          <span className="project-download__choice-icon"><Icon name={item.icon} size={19} /></span>
          <span><strong>{item.title}</strong><small>PPTX / {item.size}</small></span>
          {project.id === item.id && <Icon name="check" size={16} />}
        </button>)}
      </div>

      {!unlocked ? <form className="project-download__form" onSubmit={unlock}>
        <label htmlFor="project-download-email">Your email address</label>
        <div className="project-download__email"><Icon name="mail" size={18} /><input ref={emailRef} id="project-download-email" name="email" type="email" required autoComplete="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" pattern="[^\s@]+@[^\s@]+\.[^\s@]+" /></div>
        <label className="project-download__consent"><input required type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} /><span>I have read the <Link to="/privacy" onClick={onClose}>Privacy Policy & Service Terms</Link> and understand that the file is hosted on MediaFire.</span></label>
        <button type="submit" className="button button-primary"><Icon name="download" size={16} />Unlock {project.id === "cafe-sales" ? "Cafe Analysis" : "Hospital SQL"} PPTX</button>
        <p className="project-download__privacy">Your email is checked in this form only. This preview does not send it to Atherva or add you to a mailing list.</p>
      </form> : <div className="project-download__ready" role="status">
        <span className="project-download__success"><Icon name="check" size={21} /></span>
        <h3>Your presentation is unlocked.</h3>
        <p>{project.description}</p>
        <a ref={downloadRef} className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)}><Icon name="download" size={16} />Download PPTX on MediaFire<Icon name="arrowUp" size={14} /></a>
        <p className="project-download__host">{opened ? "The MediaFire link opens in a new tab. Select Download there to save your file." : "Opens the supplied MediaFire file page in a new tab. Select Download on that page to save the presentation."}</p>
        <button type="button" className="project-download__edit" onClick={() => { setUnlocked(false); setOpened(false); }}>Use a different email</button>
      </div>}
    </div>
  </Modal>;
}