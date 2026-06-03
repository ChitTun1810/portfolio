import Image from 'next/image'
import type { Profile } from '@/types'

export default function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal">
            <div className="about-image">
              <Image src={profile.avatar} alt={`About ${profile.name}`} width={400} height={500} unoptimized style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
            </div>
            <div className="about-image-accent" />
            <div className="exp-card">
              <div className="exp-num">{profile.experience_years}</div>
              <div className="exp-label">Years of<br />Experience</div>
            </div>
          </div>

          <div className="about-content">
            <div className="section-label">
              <i className="fas fa-user" /> About Me
            </div>
            <h2 className="section-title" id="about-heading">
              Crafting Digital Experiences
            </h2>
            <div className="about-bio">
              <p>{profile.bio}</p>
            </div>
            <div className="about-info">
              <div className="info-item">
                <span className="info-label">Full Name</span>
                <span className="info-value">{profile.name}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">{profile.location || '—'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">{profile.email || '—'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className="info-value" style={{ color: 'var(--green)' }}>✦ Available</span>
              </div>
            </div>
            {profile.cv_url && profile.cv_url !== '#' && (
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={profile.cv_url} className="btn-primary" download="ChitTun-CV.pdf" title="Download CV as PDF">
                  <i className="fas fa-file-pdf" /> Download CV
                </a>
                <a href={profile.cv_url} className="btn-secondary" target="_blank" rel="noreferrer" title="View CV in browser">
                  <i className="fas fa-eye" /> View CV
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
