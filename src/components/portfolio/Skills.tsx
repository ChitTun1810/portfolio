'use client'
import { useState, useEffect, useRef } from 'react'
import type { Skill } from '@/types'

function SkillCard({ skill }: { skill: Skill }) {
  const fillRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = fillRef.current
    if (!el) return
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        el.style.width = `${skill.level}%`
        obs.disconnect()
      }
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [skill.level])

  return (
    <div className="skill-card">
      <div className="skill-header">
        <div className="skill-name-wrap">
          <i className={`${skill.icon} colored skill-icon`} />
          <span className="skill-name">{skill.name}</span>
        </div>
        <span className="skill-level">{skill.level}%</span>
      </div>
      <div className="skill-bar">
        <div ref={fillRef} className="skill-fill" style={{ width: 0 }} />
      </div>
      <div className="skill-cat-label">{skill.category}</div>
    </div>
  )
}

export default function Skills({ skills }: { skills: Skill[] }) {
  const categories = ['All', ...Array.from(new Set(skills.map(s => s.category)))]
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? skills : skills.filter(s => s.category === active)

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><i className="fas fa-layer-group" /> Tech Stack</div>
          <h2 className="section-title" id="skills-heading">Skills &amp; Technologies</h2>
          <p className="section-subtitle">Technologies I work with to bring ideas to life.</p>
        </div>
        <div className="skills-categories" role="group" aria-label="Filter skills by category">
          {categories.map(cat => (
            <button key={cat} className={`cat-btn${active === cat ? ' active' : ''}`} onClick={() => setActive(cat)}>
              {cat}
            </button>
          ))}
        </div>
        <div className="skills-grid" role="list">
          {filtered.map(skill => <SkillCard key={skill.id} skill={skill} />)}
        </div>
      </div>
    </section>
  )
}
