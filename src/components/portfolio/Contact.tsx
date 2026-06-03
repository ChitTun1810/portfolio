'use client'
import { useState, useRef } from 'react'
import type { Profile } from '@/types'

export default function Contact({ profile }: { profile: Profile }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return
    setLoading(true)
    const data = Object.fromEntries(new FormData(formRef.current))
    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      formRef.current.reset()
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><i className="fas fa-paper-plane" /> Contact</div>
          <h2 className="section-title" id="contact-heading">Let&apos;s Work Together</h2>
          <p className="section-subtitle">Have a project in mind or just want to say hello? Drop me a message!</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            {profile.email && (
              <div className="contact-card reveal">
                <div className="contact-icon"><i className="fas fa-envelope" /></div>
                <div className="contact-card-title">Email</div>
                <a className="contact-card-value" href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            )}
            <div className="contact-card reveal">
              <div className="contact-icon"><i className="fas fa-map-marker-alt" /></div>
              <div className="contact-card-title">Location</div>
              <div className="contact-card-value">{profile.location || '—'}</div>
            </div>
            <div className="contact-card reveal">
              <div className="contact-icon"><i className="fas fa-share-alt" /></div>
              <div className="contact-card-title">Social</div>
              <div className="contact-socials" style={{ marginTop: 8 }}>
                {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" className="contact-social-btn"><i className="fab fa-github" /> GitHub</a>}
                {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-social-btn"><i className="fab fa-linkedin" /> LinkedIn</a>}
                {profile.twitter && <a href={profile.twitter} target="_blank" rel="noreferrer" className="contact-social-btn"><i className="fab fa-twitter" /> Twitter</a>}
              </div>
            </div>
          </div>

          <div className="contact-form-wrap reveal">
            <h3 className="form-title">Send a Message</h3>
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="cf-name">Your Name</label>
                  <input type="text" id="cf-name" name="name" className="form-input" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="cf-email">Your Email</label>
                  <input type="email" id="cf-email" name="email" className="form-input" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="cf-subject">Subject</label>
                <input type="text" id="cf-subject" name="subject" className="form-input" placeholder="Project Inquiry" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="cf-message">Message</label>
                <textarea id="cf-message" name="message" className="form-input" placeholder="Tell me about your project..." required />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                <i className="fas fa-paper-plane" /> {loading ? 'Sending…' : 'Send Message'}
              </button>
              {submitted && (
                <div className="form-success" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <i className="fas fa-check-circle" /> Message sent! I&apos;ll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
