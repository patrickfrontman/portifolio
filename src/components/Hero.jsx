import { profile, stats } from '../data'
import { useTypewriter } from '../hooks/useTypewriter'
import ParticleField from './ParticleField'
import Terminal from './Terminal'

export default function Hero() {
  const typed = useTypewriter(profile.typedRoles)

  return (
    <section id="home" className="hero">
      <div className="hero-grid" />
      <div className="hero-glow one" />
      <div className="hero-glow two" />
      <ParticleField />

      <div className="container">
        <div className="hero-copy">
          <span className="hero-tag">
            <span className="pulse-dot" />
            Available for new projects
          </span>
          <h1>
            Hi, I&apos;m <span className="grad">Patrick</span>
            <br />
            Software Developer
          </h1>
          <div className="hero-sub">
            <span>~/portfolio &gt; {typed}</span>
            <span className="caret" />
          </div>
          <p className="hero-desc">
            I build real-world software across the full stack — web apps, mobile
            apps and cloud infrastructure. I turn ideas into products people
            actually use.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href={profile.resumeUrl} className="btn btn-ghost">
              Download CV
            </a>
          </div>
          <div className="hero-stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <h3>
                  {s.value}
                  <em>{s.suffix}</em>
                </h3>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <Terminal />
      </div>
    </section>
  )
}
