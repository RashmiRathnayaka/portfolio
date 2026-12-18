import { skillGroups, tools } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeader tag="skills" title="What I do" subtitle="The tools I work with day to day" />
        <div className="grid-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06} className="card">
              <div className="card__head">
                <h3>{g.title}</h3>
                <span className="mono-label">{g.level}</span>
              </div>
              <p className="muted">{g.description}</p>
              <div className="tags">
                {g.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="tools">
          <span className="mono-label">also using</span>
          <div className="tags">
            {tools.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
