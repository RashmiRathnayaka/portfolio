import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skillGroups, skillLevels, tools } from '../data/skills';
import { CountUp } from './CountUp';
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

        <Reveal className="levels">
          <h3 className="levels__title">Technical proficiency</h3>
          <div className="levels__grid">
            {skillLevels.map((s, i) => (
              <motion.div
                className="level"
                key={s.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease: 'easeOut' }}
              >
                <div className="level__head">
                  <span>{s.name}</span>
                  <CountUp className="mono-label" to={s.value} suffix="%" delay={0.3 + i * 0.08} />
                </div>
                <div className="level__bar" role="progressbar" aria-valuenow={s.value} aria-valuemin={0} aria-valuemax={100} aria-label={s.name}>
                  <Fill value={s.value} delay={0.3 + i * 0.08} />
                </div>
              </motion.div>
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

/** Bar fill uses a CSS transition so it also plays when the OS asks for reduced motion. */
function Fill({ value, delay }: { value: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <span
      ref={ref}
      style={{
        width: inView ? `${value}%` : 0,
        transition: `width 1.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`,
      }}
    />
  );
}
