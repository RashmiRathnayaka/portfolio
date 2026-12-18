import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaXmark } from 'react-icons/fa6';
import { allCertificatesUrl, certificates, timeline, type Certificate } from '../data/experience';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const listInView = useInView(listRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeader tag="journey" title="Experience & education" subtitle="Where I've worked and studied" />
        <ol className="timeline" ref={listRef}>
          <motion.span
            className="timeline__line"
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={listInView ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.4 + timeline.length * 0.35, ease: 'easeInOut' }}
          />
          {timeline.map((t) => (
            <motion.li
              key={t.title}
              className="timeline__item"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: '-50px' }}
            >
              <motion.span
                className="timeline__dot"
                aria-hidden="true"
                variants={{ hidden: { scale: 0, opacity: 0 }, shown: { scale: 1, opacity: 1 } }}
                transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.15 }}
              />
              <motion.div
                className="timeline__card"
                variants={{ hidden: { opacity: 0, x: -40 }, shown: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <span className="mono-label accent">
                  {t.date} · {t.kind === 'work' ? 'work' : 'education'}
                </span>
                <h3>{t.title}</h3>
                <p className="timeline__place">{t.place}</p>
                <p className="muted">{t.description}</p>
              </motion.div>
            </motion.li>
          ))}
        </ol>

        <div className="certs" id="certificates">
          <SectionHeader tag="certificates" title="Certificates" subtitle="Courses and certifications I've completed" />
          <div className="grid-3">
            {certificates.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.12} className="card cert">
                <img className="cert__logo" src={c.logo} alt="" loading="lazy" />
                <h3>{c.title}</h3>
                <p className="mono-label">
                  {c.issuer} · {c.date}
                </p>
                <button className="btn btn--ghost btn--sm" onClick={() => setOpen(c)}>
                  View certificate
                </button>
              </Reveal>
            ))}
          </div>
          <div className="certs__more">
            <a className="btn btn--ghost" href={allCertificatesUrl} target="_blank" rel="noopener">
              View all certificates on GitHub
            </a>
          </div>
        </div>
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button ref={closeRef} className="icon-btn lightbox__close" onClick={() => setOpen(null)} aria-label="Close">
              <FaXmark />
            </button>
            <img src={open.image} alt={`${open.title} certificate`} />
          </div>
        </div>
      )}
    </section>
  );
}
