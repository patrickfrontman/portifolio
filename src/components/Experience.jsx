import { experience } from '../data'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="section-eyebrow">04. Journey</p>
          <h2 className="section-title">My path so far</h2>
          <p className="section-sub">
            From first code to shipped products — the milestones that shaped me.
          </p>
        </Reveal>

        <div className="timeline">
          {experience.map((item) => (
            <Reveal className="timeline-item" key={item.role}>
              <span className="timeline-dot" />
              <div className="timeline-card">
                <span className="timeline-date">{item.period}</span>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-org">{item.org}</p>
                <p className="timeline-desc">{item.desc}</p>
                <div className="timeline-tags">
                  {item.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
