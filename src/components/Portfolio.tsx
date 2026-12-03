import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { projects } from '@/data/projects';

export function Portfolio() {
  return (
    <div className="unslate_co--section" id="portfolio-section">
      <div className="container">
        <div className="portfolio-wrapper">
          <div className="d-flex align-items-center mb-4">
            <h2 className="mr-auto heading-h2">
              <Reveal>Portfolio</Reveal>
            </h2>
          </div>

          <div id="posts" className="row gutter-isotope-item">
            {projects.map((project) => (
              <div key={project.slug} className="item col-sm-6 col-md-6 col-lg-4 isotope-mb-2">
                <Link href={`/projects/${project.slug}`} className="portfolio-item isotope-item">
                  <div className="overlay">
                    <span className="wrap-icon icon-link2" />
                    <div className="portfolio-item-content">
                      <h3>{project.title}</h3>
                      <p>{project.cardTags}</p>
                    </div>
                  </div>
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1200}
                    height={630}
                    className="img-fluid"
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
