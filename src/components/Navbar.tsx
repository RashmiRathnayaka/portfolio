import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaFileArrowDown, FaXmark } from 'react-icons/fa6';
import { profile } from '../data/profile';
import { SectionLink } from './SectionLink';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') return setActive('');
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="logo" aria-label="Home">
          <span className="logo__mark" aria-hidden="true">
            {'</>'}
          </span>
          <span className="logo__text">{profile.name}</span>
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {sections.map((s) => (
            <SectionLink key={s.id} id={s.id} onNavigate={() => setOpen(false)} className={active === s.id ? 'is-active' : undefined}>
              {s.label}
            </SectionLink>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--ghost btn--sm nav__resume" aria-label="Resume" href={profile.cv} target="_blank" rel="noopener">
            <FaFileArrowDown aria-hidden="true" />
            <span className="nav__resume-text">Resume</span>
          </a>
          <button className="icon-btn nav__menu" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}
