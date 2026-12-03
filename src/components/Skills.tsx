import Image from 'next/image';
import { Counter } from '@/components/Counter';
import { Reveal } from '@/components/Reveal';

const skills = [
  { value: 90, label: 'HTML/CSS' },
  { value: 85, label: 'JavaScript / TypeScript' },
  { value: 80, label: 'Python' },
  { value: 75, label: 'Penetration Testing' },
] as const;

export function Skills() {
  return (
    <div className="unslate_co--section section-counter" id="skills-section">
      <div className="container">
        <div className="section-heading-wrap text-center mb-5">
          <h2 className="heading-h2 text-center divider">
            <Reveal>My Skills</Reveal>
          </h2>
          <Reveal>
            <Image src="/images/divider.png" alt="" width={78} height={6} />
          </Reveal>
        </div>

        <div className="row pt-5">
          {skills.map((skill) => (
            <div key={skill.label} className="col-6 col-sm-6 mb-5 mb-lg-0 col-md-6 col-lg-3">
              <div className="counter-v1 text-center">
                <span className="number-wrap">
                  <Counter value={skill.value} />
                  <span className="append-text">%</span>
                </span>
                <span className="counter-label">{skill.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
