import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { projects } from '../data/projects';
import { FolderTree } from '../components/FolderTree';
import { Reveal } from '../components/Reveal';
import { NotFound } from './NotFound';

export function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    if (project) document.title = `${project.title} – Rashmi Rathnayaka`;
    window.scrollTo({ top: 0 });
  }, [project]);

  if (!project) return <NotFound />;
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="case">
      <div className="container case__container">
        <Link to={{ pathname: '/', hash: '#projects' }} className="back-link">
          <FaArrowLeft aria-hidden="true" /> All projects
        </Link>

        <Reveal className="case__head">
          <span className="mono-label accent">
            {project.category}
            {project.status ? ` · ${project.status}` : ''}
          </span>
          <h1>{project.title}</h1>
          <p className="case__summary">{project.summary}</p>
          {project.links.length > 0 && (
            <div className="btn-row">
              {project.links.map((l, i) => (
                <a key={l.url} className={`btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}`} href={l.url} target="_blank" rel="noopener">
                  {l.label} <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </Reveal>

        <div className="case__layout">
          <article className="case__body">
            {project.sections.map((s, i) => (
              <Reveal key={s.heading} delay={i * 0.04} className="case__section">
                <h2>{s.heading}</h2>
                {s.body && <p>{s.body}</p>}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
            {project.gallery && (
              <Reveal className="case__section">
                <h2>Screenshots</h2>
                <div className={`gallery gallery--${project.gallery.layout}`}>
                  {project.gallery.images.map((img) => (
                    <a key={img.src} className="gallery__item" href={img.src} target="_blank" rel="noopener">
                      <img src={img.src} alt={img.alt} loading="lazy" />
                      <span className="gallery__caption">{img.alt}</span>
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </article>

          <aside className="case__aside">
            <Reveal className="card">
              <span className="mono-label">structure</span>
              <FolderTree lines={project.tree} label={project.title} />
            </Reveal>
            <Reveal className="card" delay={0.05}>
              <span className="mono-label">tech stack</span>
              <div className="tags">
                {project.tech.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </aside>
        </div>

        <Link to={`/projects/${next.slug}`} className="next-project">
          <span className="mono-label">next project</span>
          <span className="next-project__title">
            {next.title} <FaArrowRight aria-hidden="true" />
          </span>
        </Link>
      </div>
    </main>
  );
}
