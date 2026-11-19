import { Icon } from "./Icon";

const VIDEO_URL = "https://drive.google.com/file/d/1Wvju-oDTRg-8mHirzv08eeRbXLqT59Kn/view?usp=sharing";
// This image appears on the live Mirbuilders website. It is not a screenshot.
const MIR_IMAGE = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85&auto=format";

export default function FeaturedProjects() {
  return <section className="featured-projects" aria-labelledby="featured-projects-title">
    <div className="g-container">
      <div className="featured-projects__heading"><span>MORE OF OUR WORK</span><h2 id="featured-projects-title">Featured projects.</h2><p>Select a project to see the details without leaving this page.</p></div>
      <div className="featured-projects__list">
        <details className="featured-project-detail">
          <summary><span><Icon name="dashboard" size={19} /> Mirbuilders</span><span className="featured-project-detail__action">Website Development <Icon name="chevron" size={14} /></span></summary>
          <div className="featured-project-detail__content">
            <div className="featured-project-detail__preview">
              <span className="featured-project-detail__fallback"><Icon name="dashboard" size={28} />Mirbuilders</span>
              <img src={MIR_IMAGE} alt="Construction image featured on the Mirbuilders website" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} />
              <span className="featured-project-detail__caption">Image from the Mirbuilders website · not a screenshot</span>
            </div>
            <div className="featured-project-detail__copy"><span className="featured-project__tag">Website Development</span><h3>Mirbuilders</h3><p>Website development project for Mirbuilders, showcasing the creation of a dedicated business website and digital presence.</p><a href="https://mirbuilders.tiiny.site/" target="_blank" rel="noopener noreferrer">Visit Live Website <Icon name="arrowUp" size={14} /></a></div>
          </div>
        </details>
        <details className="featured-project-detail">
          <summary><span><Icon name="spark" size={19} /> AIM</span><span className="featured-project-detail__action">Video Editing <Icon name="chevron" size={14} /></span></summary>
          <div className="featured-project-detail__content featured-project-detail__content--text">
            <div className="featured-project-detail__copy"><span className="featured-project__tag">Video Editing / Creative Digital Work</span><h3>Trust by AIM</h3><p>Video editing work created for Trust by AIM, demonstrating Atherva's creative digital content capabilities.</p><p className="featured-project__notice">The video opens on Google Drive and may require permission to view.</p><a href={VIDEO_URL} target="_blank" rel="noopener noreferrer">Watch Video <Icon name="arrowUp" size={14} /></a></div>
          </div>
        </details>
      </div>
    </div>
  </section>;
}
