import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { site } from '@/data/site';

export function About() {
  return (
    <div className="unslate_co--section" id="about-section">
      <div className="container">
        <div className="section-heading-wrap text-center mb-5">
          <h2 className="heading-h2 text-center divider">
            <Reveal>About Me</Reveal>
          </h2>
          <Reveal>
            <Image src="/images/divider.png" alt="" width={78} height={6} />
          </Reveal>
        </div>

        <div className="row mt-5 justify-content-between">
          <div className="col-lg-7 mb-5 mb-lg-0">
            <Reveal as="figure" mode="image" className="dotted-bg">
              <Image
                src="/images/ako.jpg"
                alt="Jeric Septimo"
                width={1920}
                height={1434}
                className="img-fluid"
                sizes="(max-width: 991px) 100vw, 58vw"
              />
            </Reveal>
          </div>
          <div className="col-lg-4 pr-lg-5">
            <h3 className="mb-4 heading-h3">
              <Reveal>Hi, I&rsquo;m {site.name}</Reveal>
            </h3>
            <p className="lead">
              <Reveal>{site.tagline}</Reveal>
            </p>
            <p className="mb-4">
              <Reveal>
                I enjoy building clean web and software projects, and I&rsquo;m passionate about
                cybersecurity and ethical hacking. I&rsquo;m currently sharpening my skills through
                hands-on projects, capture-the-flag challenges, and student organizations such as
                the Information Technology Student Society (ITSS).
              </Reveal>
            </p>
            <p className="mb-4">
              <Reveal>
                I&rsquo;m a Certified Cybersecurity Professional (CCP) through Appkademiya, and I
                recently placed 1st in the Shinigami.ph Mini CTF, solving all 17 challenges.
              </Reveal>
            </p>
            <p className="gsap-reveal-group">
              <Reveal>
                <a href="#contact-section" className="btn btn-outline-pill btn-custom-light mr-2">
                  Get in touch
                </a>
              </Reveal>
              <Reveal>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-pill btn-custom-light"
                >
                  LinkedIn
                </a>
              </Reveal>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
