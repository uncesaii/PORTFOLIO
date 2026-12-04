import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { achievements } from '@/data/achievements';

export function Achievements() {
  return (
    <div className="unslate_co--section" id="achievements-section">
      <div className="container">
        <div className="section-heading-wrap text-center mb-5">
          <h2 className="heading-h2 text-center divider">
            <Reveal>Achievements &amp; Certifications</Reveal>
          </h2>
          <Reveal>
            <Image src="/images/divider.png" alt="" width={78} height={6} />
          </Reveal>
        </div>

        <div className="row gutter-v3 pt-4">
          {achievements.map((item) => (
            <div key={item.title} className="col-lg-6 mb-4">
              <article className={`credential-card credential-card--${item.kind}`}>
                <div className="credential-card__media">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    className="img-fluid"
                    sizes="(max-width: 991px) 100vw, 45vw"
                  />
                </div>

                <div className="credential-card__body">
                  <div className="credential-card__meta">
                    <span className="credential-card__eyebrow">{item.eyebrow}</span>
                    <span className="credential-card__date">{item.date}</span>
                  </div>

                  <h3 className="credential-card__title">{item.title}</h3>
                  <p className="credential-card__issuer">{item.issuer}</p>
                  <p className="credential-card__summary">{item.summary}</p>

                  <ul className="credential-card__highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  {item.link ? (
                    <a
                      className="credential-card__link"
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.link.label}
                      <span aria-hidden="true"> &rarr;</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
