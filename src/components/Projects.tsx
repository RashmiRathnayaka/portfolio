import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import { projects } from '../data/projects';
import { FolderTree } from './FolderTree';
import { hasProjectArt, ProjectArt } from './ProjectArt';
import { TechTag } from '../data/techIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'design', label: 'Design' },
] as const;

type FilterId = (typeof filters)[number]['id'];

export function Projects() {
  const [filter, setFilter] = useState<FilterId>('all');
  const list = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.filters.includes(filter))),
    [filter],
  );

  return (
    <section className="section section--alt" id="projects">
      <div className="container">
        <SectionHeader tag="projects" title="Featured projects" subtitle="Things I've built at work, at university and on my own" />
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f.id} className={`chip ${filter === f.id ? 'is-active' : ''}`} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid-3">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06} className={`project project--${p.filters[0]}`}>
              <Link to={`/projects/${p.slug}`} className="project__link" aria-label={`${p.title} case study`}>
                {hasProjectArt(p.slug) ? <ProjectArt slug={p.slug} /> : <FolderTree lines={p.tree} label={p.title} />}
                <div className="project__body">
                  <span className="mono-label accent">
                    {p.category}
                    {p.status ? ` · ${p.status}` : ''}
                  </span>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.summary}</p>
                  <div className="tags">
                    {p.tech.slice(0, 5).map((t) => (
                      <TechTag key={t} name={t} />
                    ))}
                    {p.tech.length > 5 && <span className="tag tag--more">+{p.tech.length - 5}</span>}
                  </div>
                  <span className="project__cta">
                    Read case study <FaArrowRight aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
