import { motion, useReducedMotion } from 'framer-motion';
import { skillGroups, skillLevels, tools } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  const reduce = useReducedMotion();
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

        <Reveal className="levels">
          <h3 className="levels__title">Technical proficiency</h3>
          <div className="levels__grid">
            {skillLevels.map((s) => (
              <div className="level" key={s.name}>
                <div className="level__head">
                  <span>{s.name}</span>
                  <span className="mono-label">{s.value}%</span>
                </div>
                <div className="level__bar" role="progressbar" aria-valuenow={s.value} aria-valuemin={0} aria-valuemax={100} aria-label={s.name}>
                  <motion.span
                    initial={reduce ? false : { width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    style={reduce ? { width: `${s.value}%` } : undefined}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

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
