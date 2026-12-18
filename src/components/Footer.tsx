import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong>{profile.name}</strong>
          <p className="muted">Full-stack developer based in Gampaha, Sri Lanka.</p>
        </div>
        <div className="footer__right">
          <div className="hero__socials">
            <a href={profile.socials.github} target="_blank" rel="noopener" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={profile.socials.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
          <p className="mono-label">
            © {new Date().getFullYear()} {profile.name} · built with React + TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
