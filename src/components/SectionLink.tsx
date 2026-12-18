import type { MouseEvent, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

type Props = { id: string; className?: string; children: ReactNode; onNavigate?: () => void };

/**
 * Link to a section of the home page. On the home page it scrolls straight to the
 * section (also when the URL already has that #hash); elsewhere it goes to /#id.
 */
export function SectionLink({ id, className, children, onNavigate }: Props) {
  const { pathname } = useLocation();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (pathname !== '/') return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  return (
    <Link to={{ pathname: '/', hash: `#${id}` }} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
