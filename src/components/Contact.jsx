import { useState } from 'react'
import { profile } from '../data'
import Reveal from './Reveal'

const channels = [
  { ico: '✉️', label: 'Email', val: profile.email, href: `mailto:${profile.email}` },
  { ico: '🐙', label: 'GitHub', val: profile.github.replace('https://', ''), href: profile.github },
  { ico: '💼', label: 'LinkedIn', val: profile.linkedin.replace('https://', ''), href: profile.linkedin },
  { ico: '📍', label: 'Location', val: profile.location, href: null },
]

const validate = (name, value, all) => {
  const clean = value.trim()
  if (!clean) return 'This field is required'
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return 'Enter a valid email address'
  }
  if (name === 'message' && clean.length < 10) {
    return 'Message should be at least 10 characters'
  }
  if (!all) return ''
  return all
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((err) => ({ ...err, [name]: validate(name, value) }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = {
      name: validate('name', form.name),
      email: validate('email', form.email),
      message: validate('message', form.message),
    }
    setErrors(errs)
    if (errs.name || errs.email || errs.message) {
      setStatus({ type: 'err', text: 'Please fix the highlighted fields.' })
      return
    }

    setStatus({ type: 'ok', text: `Thanks ${form.name.trim()}! Your message is ready. This demo doesn't send mail — connect via the channels on the left.` })
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="section-eyebrow">05. Contact</p>
          <h2 className="section-title">Let&apos;s build something together</h2>
          <p className="section-sub">
            Have a project in mind, or just want to say hi? My inbox is open.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-info">
            <p>
              I&apos;m currently open to freelance work, internships and
              junior-level opportunities. Whether it&apos;s a web app, a mobile
              app or setting up a deployment pipeline — let&apos;s talk.
            </p>
            <div className="contact-channels">
              {channels.map((c) => (
                <a
                  key={c.label}
                  className="channel"
                  href={c.href || undefined}
                  target={c.href ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  <span className="channel-ico">{c.ico}</span>
                  <span>
                    <span className="lbl" style={{ display: 'block' }}>
                      {c.label}
                    </span>
                    <span className="val">{c.val}</span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  className={errors.name ? 'invalid' : ''}
                />
                {errors.name && <span className="err">{errors.name}</span>}
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  className={errors.email ? 'invalid' : ''}
                />
                {errors.email && <span className="err">{errors.email}</span>}
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about your project..."
                  className={errors.message ? 'invalid' : ''}
                />
                {errors.message && <span className="err">{errors.message}</span>}
              </div>

              {status && (
                <div className={`form-status ${status.type}`}>{status.text}</div>
              )}

              <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                Send Message →
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
