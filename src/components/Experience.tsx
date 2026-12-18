import { useEffect, useRef, useState } from 'react';
import { FaXmark } from 'react-icons/fa6';
import { certificates, timeline, type Certificate } from '../data/experience';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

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
        <ol className="timeline">
          {timeline.map((t, i) => (
            <li key={t.title} className="timeline__item">
              <Reveal delay={i * 0.05} className="timeline__card">
                <span className="mono-label accent">
                  {t.date} · {t.kind === 'work' ? 'work' : 'education'}
                </span>
                <h3>{t.title}</h3>
                <p className="timeline__place">{t.place}</p>
                <p className="muted">{t.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="certs" id="certificates">
          <SectionHeader tag="certificates" title="Certificates" subtitle="Courses and certifications I've completed" />
          <div className="grid-3">
            {certificates.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="card cert">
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
