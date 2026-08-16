import { useEffect, useRef, useState } from 'react'
import { skillGroups, categories } from '../data'
import Reveal from './Reveal'

function SkillBar({ skill }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <div className="skill-head">
        <span className="skill-name">{skill.name}</span>
      </div>
      <div className="bar">
        <div
          className="bar-fill"
          style={{ width: visible ? `${skill.level}%` : '0%' }}
        />
      </div>
      <div className="skill-pct">{visible ? skill.level : 0}%</div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState('All')

  const groups =
    active === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.name === active)

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="section-eyebrow">02. Skills</p>
          <h2 className="section-title">Technologies I work with</h2>
          <p className="section-sub">
            Skills I&apos;ve learned and sharpened through real projects — filter
            by discipline and watch the progress bars load.
          </p>
        </Reveal>

        <Reveal className="filters">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter-btn${active === c ? ' active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="skills-grid">
          {groups.map((group) => (
            <Reveal className="skill-card" key={group.name}>
              <div className="skill-head">
                <span className="skill-ico">{group.emoji}</span>
                <div>
                  <div className="skill-name">{group.name}</div>
                  <div className="skill-cat">
                    {group.skills.length} skill{group.skills.length > 1 ? 's' : ''}
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gap: '16px' }}>
                {group.skills.map((s) => (
                  <SkillBar key={s.name} skill={s} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
