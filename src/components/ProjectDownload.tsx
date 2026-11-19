import Modal from "./Modal";
import { Icon } from "./Icon";
import { PROJECT_DEMOS, type ProjectDemo } from "../lib/projectDemos";

export default function ProjectDownload({ project, onSelect, onClose }: { project: ProjectDemo; onSelect: (id: string) => void; onClose: () => void }) {
  return <Modal title={`Open ${project.title}`} onClose={onClose}>
    <div className="project-download">
      <span className="project-download__eyebrow"><Icon name="document" size={14} /> OUR WORK / PROJECT PRESENTATIONS</span>
      <h2>Explore the work.</h2>
      <p className="project-download__intro">Choose a PowerPoint presentation. Files are hosted on MediaFire and open in a new tab; these are presentations, not interactive applications.</p>
      <div className="project-download__choices" role="group" aria-label="Choose a project presentation">
        {PROJECT_DEMOS.map((item) => <button key={item.id} type="button" aria-pressed={project.id === item.id} onClick={() => onSelect(item.id)}>
          <span className="project-download__choice-icon"><Icon name={item.icon} size={19} /></span>
          <span><strong>{item.title}</strong><small>PowerPoint presentation</small></span>
          {project.id === item.id && <Icon name="check" size={16} />}
        </button>)}
      </div>
      <div className="project-download__ready">
        <h3>{project.title}</h3><p>{project.description}</p>
        <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer"><Icon name="download" size={16} />Open on MediaFire <Icon name="arrowUp" size={14} /></a>
        <p className="project-download__host">Opens a third-party file page in a new tab. Select Download there to save the PPTX.</p>
      </div>
    </div>
  </Modal>;
}
