import { LuCode, LuPalette, LuSmartphone } from 'react-icons/lu';
import { skillGroups, tools } from '../data/skills';
import { TechTag } from '../data/techIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const groupIcons = [<LuCode key="web" />, <LuSmartphone key="mobile" />, <LuPalette key="design" />];

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeader tag="skills" title="What I do" subtitle="The tools I work with day to day" />
        <div className="grid-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06} className={`card skill-card skill-card--${i}`}>
              <span className="skill-card__icon" aria-hidden="true">
                {groupIcons[i]}
              </span>
              <div className="card__head">
                <h3>{g.title}</h3>
              </div>
              <p className="muted">{g.description}</p>
              <div className="tags">
                {g.tags.map((t) => (
                  <TechTag key={t} name={t} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="tools">
          <span className="mono-label">also using</span>
          <div className="tags">
            {tools.map((t) => (
              <TechTag key={t} name={t} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
