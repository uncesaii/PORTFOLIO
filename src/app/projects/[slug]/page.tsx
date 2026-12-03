import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, getProjectSlugs } from '@/data/projects';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: 'Project not found' };
  }

  return {
    title: project.title,
    description: project.coverSubtitle,
    openGraph: {
      title: project.title,
      description: project.coverSubtitle,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <div className="cover-v1 gradient-bottom-black">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-10 mx-auto text-center">
              <h1 className="heading">{project.title}</h1>
              <h2 className="subheading">{project.coverSubtitle}</h2>
            </div>
          </div>
        </div>

        <a href="#portfolio-single-section" className="mouse-wrap smoothscroll">
          <span className="mouse">
            <span className="scroll" />
          </span>
          <span className="mouse-label">Scroll</span>
        </a>
      </div>

      <div className="container">
        <div className="portfolio-single-wrap unslate_co--section" id="portfolio-single-section">
          <div className="portfolio-single-inner">
            <h2 className="heading-portfolio-single-h2">{project.title}</h2>

            <div className="row justify-content-between mb-5">
              <div className="col-12 mb-4">
                <figure className="mb-4">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1200}
                    height={630}
                    className="img-fluid"
                    priority
                  />
                </figure>
              </div>

              <div className="col-12 mb-5">
                <div className="row">
                  {project.details.map((detail) => (
                    <div key={detail.label} className="col-sm-6 col-md-6 col-lg-3">
                      <div className="detail-v1">
                        <span className="detail-label">{detail.label}</span>
                        <span className="detail-val">
                          {detail.href ? (
                            <a href={detail.href} target="_blank" rel="noopener noreferrer">
                              {detail.value}
                            </a>
                          ) : (
                            detail.value
                          )}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-6 pr-md-5">
                <p>{project.paragraphs[0]}</p>
              </div>
              <div className="col-md-6 pl-md-5">
                <p>{project.paragraphs[1]}</p>
                <p>
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-pill btn-custom-light mr-2"
                    >
                      {link.label}
                    </a>
                  ))}
                </p>
              </div>
            </div>

            <p>
              <Link href="/#portfolio-section" className="btn btn-outline-pill btn-custom-light">
                Back to Portfolio
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
