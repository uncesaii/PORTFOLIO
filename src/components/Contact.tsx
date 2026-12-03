import Image from 'next/image';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
import { site } from '@/data/site';

export function Contact() {
  return (
    <div className="unslate_co--section" id="contact-section">
      <div className="container">
        <div className="section-heading-wrap text-center mb-5">
          <h2 className="heading-h2 text-center divider">
            <Reveal>Get In Touch</Reveal>
          </h2>
          <Reveal>
            <Image src="/images/divider.png" alt="" width={78} height={6} />
          </Reveal>
        </div>

        <div className="row justify-content-between">
          <div className="col-md-6">
            <ContactForm />
          </div>

          <div className="col-md-4">
            <div className="contact-info-v1">
              <div className="d-block">
                <span className="d-block contact-info-label">Email</span>
                <a href={`mailto:${site.email}`} className="contact-info-val">
                  {site.email}
                </a>
              </div>
              <div className="d-block">
                <span className="d-block contact-info-label">Location</span>
                <address className="contact-info-val">
                  {site.location.city}
                  <br />
                  {site.location.country}
                </address>
              </div>
              <div className="d-block">
                <span className="d-block contact-info-label">Connect</span>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-val d-block"
                >
                  LinkedIn
                </a>
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-val d-block"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
