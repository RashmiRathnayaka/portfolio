import { FaEnvelope, FaLinkedinIn, FaLocationDot, FaPhone } from 'react-icons/fa6';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const items = [
  { icon: <FaEnvelope />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: <FaPhone />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: <FaLinkedinIn />, label: 'LinkedIn', value: 'in/rashmi-rathnayaka', href: profile.socials.linkedin },
  { icon: <FaLocationDot />, label: 'Location', value: profile.location },
];

export function Contact() {
  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        <SectionHeader tag="contact" title="Get in touch" subtitle="Have a role or a project in mind? I'd be glad to hear about it." />
        <div className="contact">
          <Reveal className="contact__intro">
            <h3>Let&apos;s talk</h3>
            <p className="muted">I&apos;m open to full-stack software engineering roles. The quickest way to reach me is by email.</p>
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <FaEnvelope aria-hidden="true" /> Email me
            </a>
          </Reveal>
          <div className="contact__list">
            {items.map((it, i) => {
              const inner = (
                <>
                  <span className="info-card__icon" aria-hidden="true">
                    {it.icon}
                  </span>
                  <div>
                    <span className="info-card__label">{it.label}</span>
                    <span className="info-card__value">{it.value}</span>
                  </div>
                </>
              );
              return (
                <Reveal key={it.label} delay={i * 0.05}>
                  {it.href ? (
                    <a className="info-card info-card--link" href={it.href} target={it.href.startsWith('http') ? '_blank' : undefined} rel="noopener">
                      {inner}
                    </a>
                  ) : (
                    <div className="info-card">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
