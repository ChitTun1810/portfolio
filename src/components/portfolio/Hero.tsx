'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import type { Profile } from '@/types'

function Typewriter({ roles }: { roles: string[] }) {
  const [text, setText] = useState('')
  useEffect(() => {
    if (!roles.length) return
    let ri = 0, ci = 0, deleting = false
    const tick = () => {
      const word = roles[ri % roles.length]
      if (deleting) ci--; else ci++
      setText(word.slice(0, ci))
      let delay = deleting ? 60 : 110
      if (!deleting && ci === word.length) { delay = 1800; deleting = true }
      if (deleting && ci === 0) { deleting = false; ri++; delay = 300 }
      setTimeout(tick, delay)
    }
    tick()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <span className="typewriter">{text}</span>
}

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="hero" aria-label="Hero section">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-dot" />
              <span>Available for opportunities</span>
            </div>
            <h1 className="hero-title">
              Hi, I&apos;m
              <span className="hero-name">{profile.name}</span>
            </h1>
            <div className="hero-role-wrap">
              <span className="hero-role-prefix">I&apos;m a</span>
              <Typewriter roles={profile.roles} />
            </div>
            <p className="hero-bio">{profile.bio}</p>
            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                <i className="fas fa-rocket" /> View My Work
              </a>
              {profile.cv_url && profile.cv_url !== '#' && (
                <a
                  href={profile.cv_url}
                  className="btn-secondary"
                  download="ChitTun-CV.pdf"
                  title="Download CV as PDF"
                >
                  <i className="fas fa-file-pdf" /> Download CV
                </a>
              )}
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-num">{profile.experience_years}</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <div className="stat-num">{profile.projects_count}</div>
                <div className="stat-label">Projects Built</div>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <div className="stat-num">{profile.clients_count}</div>
                <div className="stat-label">Happy Clients</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-avatar-wrap">
              <div className="avatar-ring avatar-ring-1" />
              <div className="avatar-ring avatar-ring-2" />
              <div className="avatar-inner">
                <Image src={profile.avatar} alt={profile.name} width={240} height={240} unoptimized />
              </div>
              <div className="hero-float-cards">
                <div className="float-card float-card-1">
                  <i className="fas fa-code" style={{ color: 'var(--accent)' }} />
                  <span>Clean Code</span>
                </div>
                <div className="float-card float-card-2">
                  <i className="fas fa-rocket" style={{ color: 'var(--green)' }} />
                  <span>Fast Delivery</span>
                </div>
                <div className="float-card float-card-3">
                  <i className="fas fa-star" style={{ color: 'var(--orange)' }} />
                  <span>Quality First</span>
                </div>
              </div>
            </div>
            <div className="hero-socials">
              {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub"><i className="fab fa-github" /></a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>}
              {profile.twitter && <a href={profile.twitter} target="_blank" rel="noreferrer" className="social-link" aria-label="Twitter"><i className="fab fa-twitter" /></a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
