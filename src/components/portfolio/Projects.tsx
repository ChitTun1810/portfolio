'use client'
import { useState } from 'react'
import Image from 'next/image'
import type { Project } from '@/types'

export default function Projects({ projects }: { projects: Project[] }) {
  const categories = ['All', 'Featured', ...Array.from(new Set(projects.map(p => p.category).filter(Boolean)))]
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects
    : active === 'Featured' ? projects.filter(p => p.featured)
    : projects.filter(p => p.category === active)

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><i className="fas fa-folder-open" /> Portfolio</div>
          <h2 className="section-title" id="projects-heading">Featured Projects</h2>
          <p className="section-subtitle">A selection of my recent work and side projects.</p>
        </div>
        <div className="projects-filter" role="group" aria-label="Filter projects">
          {categories.map(cat => (
            <button key={cat} className={`filter-btn${active === cat ? ' active' : ''}`} onClick={() => setActive(cat)}>
              {cat}
            </button>
          ))}
        </div>
        <div className="projects-grid" role="list">
          {filtered.length === 0 && (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', gridColumn: '1/-1', padding: '40px' }}>
              No projects found.
            </p>
          )}
          {filtered.map((p, i) => (
            <div key={p.id} className={`project-card${p.featured ? ' featured' : ''} reveal`} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="project-image">
                {p.image && (
                  <Image src={p.image} alt={p.title} width={600} height={200} unoptimized style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                )}
                <div className="project-overlay">
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="overlay-btn" title="View Code"><i className="fab fa-github" /></a>}
                  {p.live && p.live !== '#' && <a href={p.live} target="_blank" rel="noreferrer" className="overlay-btn" title="Live Demo"><i className="fas fa-external-link-alt" /></a>}
                </div>
              </div>
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="project-tags">
                  {(p.tech || []).map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
