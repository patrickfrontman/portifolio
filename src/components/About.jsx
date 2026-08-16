import Reveal from './Reveal'

const highlights = [
  'Full Stack Development',
  'React & Node.js',
  'React Native',
  'Docker & CI/CD',
  'REST APIs',
  'Git Workflows',
  'Database Design',
  'Linux & Cloud',
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="section-eyebrow">01. About Me</p>
          <h2 className="section-title">Developer with a mission to build</h2>
          <p className="section-sub">
            From first lines of code to shipped products — here is my story.
          </p>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-copy">
            <p>
              I&apos;m <strong>Patrick</strong>, a self-driven software developer
              who turned a curiosity for how software works into a real
              engineering skillset. I&apos;ve studied and practiced{' '}
              <strong>full-stack development</strong> — frontend, backend,
              databases, and deployment — and I build applications designed for
              the <strong>real world</strong>, not just tutorials.
            </p>
            <p>
              My learning journey started with the fundamentals: algorithms,
              data structures and clean code. That grew into building complete
              products with <strong>React, Node.js, React Native and Docker</strong>.
              I care about writing maintainable code, testing what I ship, and
              deploying it to production with confidence.
            </p>
            <p>
              Right now I&apos;m focused on going deeper into system design and
              cloud infrastructure, while contributing to open-source and
              taking on freelance projects that challenge me.
            </p>
            <div className="skill-tags">
              {highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="code-card">
              <pre style={{ margin: 0 }}>
{`<span className="c">// profile.config.js</span>

<span className="k">const</span> <span className="f">developer</span> = {`}
              </pre>
              <pre style={{ margin: 0 }}>
{`  name: <span className="s">"Patrick"</span>,
  role: <span className="s">"Software Developer"</span>,
  stack: [<span className="s">"web"</span>, <span className="s">"mobile"</span>, <span className="s">"devops"</span>],
  learning: <span className="k">true</span>,
  ship: () => {
    <span className="k">while</span> (coffeeRemaining()) {
      build();
      test();
      deploy();
    }
  }
};`}
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
