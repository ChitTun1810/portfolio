import type { Profile, Skill, Project, Experience, Message } from '@/types'

type Panel = 'overview' | 'profile' | 'skills' | 'projects' | 'experience' | 'messages' | 'settings'

interface Props {
  profile: Profile | null
  skills: Skill[]
  projects: Project[]
  experience: Experience[]
  messages: Message[]
  onNavigate: (panel: Panel) => void
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export default function OverviewPanel({ profile, skills, projects, experience, messages, onNavigate }: Props) {
  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Welcome back 👋</h1>
          <div className="panel-subtitle">Here&apos;s a snapshot of your portfolio{profile ? `, ${profile.name}` : ''}.</div>
        </div>
      </div>

      <div className="stats-grid">
        {[
          { label: 'Projects', value: projects.length, icon: 'fa-folder-open', color: 'blue' },
          { label: 'Skills', value: skills.length, icon: 'fa-layer-group', color: 'green' },
          { label: 'Experience', value: experience.length, icon: 'fa-briefcase', color: 'purple' },
          { label: 'Messages', value: messages.length, icon: 'fa-inbox', color: 'orange' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.color}`}><i className={`fas ${s.icon}`} /></div>
            <div className="stat-info">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 8 }}>
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h2 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Recent Projects</h2>
            <button className="admin-btn admin-btn-secondary admin-btn-sm" onClick={() => onNavigate('projects')}>View All</button>
          </div>
          <div className="data-list">
            {projects.slice(0, 4).length ? projects.slice(0, 4).map(p => (
              <div key={p.id} className="data-item">
                <div className="data-item-main">
                  <div className="data-item-title">{p.title}</div>
                  <div className="data-item-sub">{(p.tech || []).join(', ')}</div>
                </div>
                <span className={`data-item-badge ${p.featured ? 'badge-blue' : 'badge-gray'}`}>
                  {p.featured ? 'Featured' : p.category || 'Project'}
                </span>
              </div>
            )) : <div className="empty-state"><i className="fas fa-folder-open" /><p>No projects yet</p></div>}
          </div>
        </div>

        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h2 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Recent Messages</h2>
            <button className="admin-btn admin-btn-secondary admin-btn-sm" onClick={() => onNavigate('messages')}>View All</button>
          </div>
          <div className="data-list">
            {messages.slice(0, 4).length ? [...messages].reverse().slice(0, 4).map(m => (
              <div key={m.id} className="data-item">
                <div className="data-item-main">
                  <div className="data-item-title">{m.name}</div>
                  <div className="data-item-sub">{m.subject || 'No subject'}</div>
                </div>
                <span className="data-item-badge badge-blue">{timeAgo(m.createdAt)}</span>
              </div>
            )) : <div className="empty-state"><i className="fas fa-inbox" /><p>No messages yet</p></div>}
          </div>
        </div>
      </div>
    </div>
  )
}
