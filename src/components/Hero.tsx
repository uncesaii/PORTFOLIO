import { Reveal } from '@/components/Reveal';
import { site } from '@/data/site';

export function Hero() {
  return (
    <div className="cover-v1 hero-ako" id="home-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-8 mx-auto text-center">
            <Reveal as="h1" mode="hero" className="heading" delay={0}>
              {site.name}
            </Reveal>
            <Reveal as="h2" mode="hero" className="subheading" delay={250}>
              {site.roles}
            </Reveal>
            <Reveal as="p" mode="hero" className="mt-4" delay={500}>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-pill btn-custom-light mr-2"
              >
                GitHub
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-pill btn-custom-light"
              >
                LinkedIn
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      <a href="#portfolio-section" className="mouse-wrap smoothscroll">
        <span className="mouse">
          <span className="scroll" />
        </span>
        <span className="mouse-label">Scroll</span>
      </a>
    </div>
  );
}
