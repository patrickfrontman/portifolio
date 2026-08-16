import { useState } from 'react'
import { projects, categories, profile } from '../data'
import Reveal from './Reveal'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const visible =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.cat === filter)

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="section-eyebrow">03. Projects</p>
          <h2 className="section-title">Real-world applications I&apos;ve built</h2>
          <p className="section-sub">
            Projects designed for real users — not tutorials. Click a card to
            see what went into each build.
          </p>
        </Reveal>

        <Reveal className="filters">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter-btn${filter === c ? ' active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="projects-grid">
          {visible.map((p) => (
            <Reveal className="project-card" key={p.id}>
              <div className="project-thumb">
                {p.featured && <span className="project-featured">★ Featured</span>}
                <span className="thumb-grad" style={{ background: p.gradient }} />
                <span className="emoji" role="img" aria-label={p.title}>
                  {p.emoji}
                </span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tech">
                  {p.tech.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <button type="button" onClick={() => setSelected(p)}>
                    Details ↗
                  </button>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    Source
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head">
              <h2 className="section-title" style={{ fontSize: '1.6rem' }}>
                {selected.emoji} {selected.title}
              </h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                ✕
              </button>
              <div className="modal-tech">
                {selected.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="modal-body">
              <h4>About this project</h4>
              <p>{selected.desc}</p>
              <h4>What went into the build</h4>
              <ul>
                {selected.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
