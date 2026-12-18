import { Link } from 'react-router-dom';
import { FaDownload, FaEnvelope, FaGraduationCap, FaLocationDot, FaUser } from 'react-icons/fa6';
import { about, profile } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const info = [
  { icon: <FaUser />, label: 'Name', value: profile.name },
  { icon: <FaEnvelope />, label: 'Email', value: profile.email },
  { icon: <FaLocationDot />, label: 'Location', value: profile.location },
  { icon: <FaGraduationCap />, label: 'Education', value: profile.education },
];

export function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <SectionHeader tag="about" title="Who I am" subtitle="A little about me and how I work" />
        <div className="about">
          <Reveal className="about__photo">
            <img src={profile.photo} alt="" loading="lazy" width={680} height={800} />
          </Reveal>
          <Reveal className="about__content" delay={0.1}>
            <h3>{about.title}</h3>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <div className="info-grid">
              {info.map((i) => (
                <div className="info-card" key={i.label}>
                  <span className="info-card__icon" aria-hidden="true">
                    {i.icon}
                  </span>
                  <div>
                    <span className="info-card__label">{i.label}</span>
                    <span className="info-card__value">{i.value}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="btn-row">
              <a className="btn btn--primary" href={profile.cv} download>
                <FaDownload aria-hidden="true" /> Download CV
              </a>
              <Link className="btn btn--ghost" to={{ pathname: '/', hash: '#contact' }}>
                Let&apos;s talk
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
