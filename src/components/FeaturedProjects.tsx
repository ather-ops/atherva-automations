import { Icon } from "./Icon";

const VIDEO_URL = "https://drive.google.com/file/d/1Wvju-oDTRg-8mHirzv08eeRbXLqT59Kn/view?usp=sharing";

export default function FeaturedProjects() {
  return <section className="featured-projects" aria-labelledby="featured-projects-title">
    <div className="g-container">
      <div className="featured-projects__heading"><span>MORE OF OUR WORK</span><h2 id="featured-projects-title">Website & creative projects.</h2><p>Explore more of the digital work created by Atherva.</p></div>
      <div className="featured-projects__grid">
        <article className="featured-project">
          <div className="featured-project__placeholder" aria-label="Website preview placeholder"><Icon name="dashboard" size={30} /><span>WEBSITE DEVELOPMENT</span><strong>Mirbuilders</strong><small>Website preview</small></div>
          <div className="featured-project__body"><span className="featured-project__tag">Website Development</span><h3>Mirbuilders</h3><p>Website development project for Mirbuilders, showcasing the creation of a dedicated business website and digital presence.</p><a href="https://mirbuilders.tiiny.site/" target="_blank" rel="noopener noreferrer">Visit Live Website <Icon name="arrowUp" size={14} /></a></div>
        </article>
        <article className="featured-project">
          <div className="featured-project__video"><iframe title="Trust by AIM video editing project preview" src="https://drive.google.com/file/d/1Wvju-oDTRg-8mHirzv08eeRbXLqT59Kn/preview" allow="autoplay; fullscreen" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div>
          <div className="featured-project__body"><span className="featured-project__tag">Video Editing / Creative Digital Work</span><h3>Trust by AIM</h3><p>Video editing work created for Trust by AIM, demonstrating Atherva's creative digital content capabilities.</p><p className="featured-project__notice">Preview availability depends on Google Drive sharing permissions. If it does not load, use the link below.</p><a href={VIDEO_URL} target="_blank" rel="noopener noreferrer">Watch Video <Icon name="arrowUp" size={14} /></a></div>
        </article>
      </div>
    </div>
  </section>;
}
