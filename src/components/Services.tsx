import Image from 'next/image';
import { Reveal } from '@/components/Reveal';

const services = [
  {
    icon: '/images/svg/001-options.svg',
    title: (
      <>
        Web <br /> Development
      </>
    ),
    description:
      'Building responsive, modern websites and web applications with a focus on clean code and usability.',
  },
  {
    icon: '/images/svg/002-chat.svg',
    title: (
      <>
        Software <br /> Development
      </>
    ),
    description:
      'Developing practical software projects, from idea and architecture to implementation and testing.',
  },
  {
    icon: '/images/svg/003-contact-book.svg',
    title: (
      <>
        Cyber <br /> Security
      </>
    ),
    description:
      'Applying security best practices to protect systems, data, and users against modern threats.',
  },
  {
    icon: '/images/svg/004-percentage.svg',
    title: (
      <>
        Penetration <br /> Testing
      </>
    ),
    description:
      'Ethically testing applications and networks to find weaknesses before attackers do.',
  },
  {
    icon: '/images/svg/006-goal.svg',
    title: (
      <>
        Frontend <br /> Engineering
      </>
    ),
    description:
      'Turning designs into fast, accessible, and maintainable interfaces with modern tooling.',
  },
  {
    icon: '/images/svg/005-line-chart.svg',
    title: (
      <>
        Automation <br /> &amp; Scripting
      </>
    ),
    description:
      'Writing scripts and automation to streamline repetitive tasks and support security workflows.',
  },
];

export function Services() {
  return (
    <div className="unslate_co--section" id="services-section">
      <div className="container">
        <div className="section-heading-wrap text-center mb-5">
          <h2 className="heading-h2 text-center divider">
            <Reveal>What I Do</Reveal>
          </h2>
          <Reveal>
            <Image src="/images/divider.png" alt="" width={78} height={6} />
          </Reveal>
        </div>

        <div className="row gutter-v3">
          {services.map((service) => (
            <div key={service.icon} className="col-md-6 col-lg-4 mb-4">
              <div className="feature-v1">
                <div className="wrap-icon mb-3">
                  <Image src={service.icon} alt="" width={45} height={45} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
