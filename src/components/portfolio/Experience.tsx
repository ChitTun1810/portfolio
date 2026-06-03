import type { Experience } from '@/types'

export default function ExperienceSection({ experience }: { experience: Experience[] }) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><i className="fas fa-briefcase" /> Journey</div>
          <h2 className="section-title" id="experience-heading">Experience &amp; Education</h2>
          <p className="section-subtitle">My professional journey and academic background.</p>
        </div>
        <div className="timeline" role="list">
          {experience.map((item, i) => (
            <div key={item.id} className="timeline-item reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              {i % 2 === 0 ? (
                <>
                  <div className="timeline-content">
                    <div className="timeline-period">{item.period}</div>
                    <h3 className="timeline-title">{item.title}</h3>
                    <div className="timeline-company">
                      <i className={item.type === 'work' ? 'fas fa-building' : 'fas fa-graduation-cap'} />
                      {' '}{item.company} · {item.location}
                    </div>
                    <p className="timeline-desc">{item.description}</p>
                    <div className="timeline-skills">
                      {(item.skills || []).map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                  </div>
                  <div className="timeline-spacer" />
                </>
              ) : (
                <>
                  <div className="timeline-spacer" />
                  <div className="timeline-content">
                    <div className="timeline-period">{item.period}</div>
                    <h3 className="timeline-title">{item.title}</h3>
                    <div className="timeline-company">
                      <i className={item.type === 'work' ? 'fas fa-building' : 'fas fa-graduation-cap'} />
                      {' '}{item.company} · {item.location}
                    </div>
                    <p className="timeline-desc">{item.description}</p>
                    <div className="timeline-skills">
                      {(item.skills || []).map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                  </div>
                </>
              )}
              <div className={`timeline-dot ${item.type}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
