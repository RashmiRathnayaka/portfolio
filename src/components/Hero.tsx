import { motion } from 'framer-motion';
import { SectionLink } from './SectionLink';
import { FaArrowRight, FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import { profile } from '../data/profile';
import { useTypewriter } from '../hooks/useTypewriter';

export function Hero() {
  const typed = useTypewriter(profile.typewriter);
  const fade = (d: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: d },
  });

  return (
    <section className="hero" id="home">
      <div className="aurora" aria-hidden="true">
        <span className="aurora__blob aurora__blob--1" />
        <span className="aurora__blob aurora__blob--2" />
        <span className="aurora__blob aurora__blob--3" />
      </div>
      <div className="container hero__grid">
        <div className="hero__content">
          <motion.span className="badge" {...fade(0)}>
            <span className="badge__dot" aria-hidden="true" /> {profile.badge}
          </motion.span>
          <motion.p className="hero__hello" {...fade(0.05)}>
            Hello, I&apos;m
          </motion.p>
          <motion.h1 className="hero__name" {...fade(0.1)}>
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>
          <motion.p className="hero__role" {...fade(0.15)} aria-label={profile.role}>
            <span aria-hidden="true">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </motion.p>
          <motion.p className="hero__intro" {...fade(0.2)}>
            {profile.heroIntro}
          </motion.p>
          <motion.div className="hero__actions" {...fade(0.25)}>
            <SectionLink id="projects" className="btn btn--primary">
              View projects <FaArrowRight aria-hidden="true" />
            </SectionLink>
            <SectionLink id="contact" className="btn btn--ghost">
              Get in touch
            </SectionLink>
          </motion.div>
          <motion.div className="hero__socials" {...fade(0.3)}>
            <a href={profile.socials.github} target="_blank" rel="noopener" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={profile.socials.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </motion.div>
        </div>

        <motion.div className="hero__visual" {...fade(0.15)}>
          <div className="photo">
            <img src={profile.photo} alt={profile.name} width={680} height={800} />
          </div>
          <div className="code-card" aria-label="About Rashmi in code">
            <div className="code-card__bar">
              <i />
              <i />
              <i />
              <span>rashmi.ts</span>
            </div>
            <pre>
              <span className="k">const</span> rashmi = {'{'}
              {'\n  '}
              <span className="p">role</span>: <span className="s">"Software Engineer Intern @ SLT"</span>,{'\n  '}
              <span className="p">stack</span>: [<span className="s">"React"</span>, <span className="s">"TypeScript"</span>,{' '}
              <span className="s">"Node.js"</span>, <span className="s">"PostgreSQL"</span>],{'\n  '}
              <span className="p">building</span>: <span className="s">"Multi-tenant HR SaaS"</span>,{'\n  '}
              <span className="p">openTo</span>: <span className="s">"full-stack roles"</span>
              {'\n'}
              {'};'}
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
