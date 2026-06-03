'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import type { Profile, Skill, Project, Experience, Message, Settings } from '@/types'

// ── Panels ──────────────────────────────────────────────────────────────────
import OverviewPanel from './panels/Overview'
import ProfilePanel from './panels/ProfilePanel'
import SkillsPanel from './panels/SkillsPanel'
import ProjectsPanel from './panels/ProjectsPanel'
import ExperiencePanel from './panels/ExperiencePanel'
import MessagesPanel from './panels/MessagesPanel'
import SettingsPanel from './panels/SettingsPanel'

type Panel = 'overview' | 'profile' | 'skills' | 'projects' | 'experience' | 'messages' | 'settings'

const NAV_ITEMS: { id: Panel; icon: string; label: string; section: string }[] = [
  { id: 'overview', icon: 'fa-chart-pie', label: 'Overview', section: 'Dashboard' },
  { id: 'profile', icon: 'fa-user-circle', label: 'Profile', section: 'Content' },
  { id: 'skills', icon: 'fa-layer-group', label: 'Skills', section: 'Content' },
  { id: 'projects', icon: 'fa-folder-open', label: 'Projects', section: 'Content' },
  { id: 'experience', icon: 'fa-briefcase', label: 'Experience', section: 'Content' },
  { id: 'messages', icon: 'fa-inbox', label: 'Messages', section: 'Communication' },
  { id: 'settings', icon: 'fa-cog', label: 'Settings', section: 'System' },
]

function Toast({ message, type, onClose }: { message: string; type: string; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t) }, [onClose])
  const colors: Record<string, string> = { success: 'var(--green)', error: 'var(--red)', info: 'var(--accent)' }
  const icons: Record<string, string> = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' }
  return (
    <div className="toast">
      <i className={`fas ${icons[type] || 'fa-info-circle'}`} style={{ color: colors[type] || 'var(--accent)' }} />
      {message}
    </div>
  )
}

export default function AdminDashboard() {
  const router = useRouter()
  const [panel, setPanel] = useState<Panel>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [time, setTime] = useState('')
  const [toasts, setToasts] = useState<{ id: string; message: string; type: string }[]>([])

  // Data state
  const [profile, setProfile] = useState<Profile | null>(null)
  const [skills, setSkills] = useState<Skill[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [experience, setExperience] = useState<Experience[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [settings, setSettings] = useState<Settings | null>(null)

  const toast = useCallback((message: string, type = 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  // Fetch all data
  const fetchAll = useCallback(async () => {
    const [p, sk, pr, ex, ms, st] = await Promise.all([
      fetch('/api/profile').then(r => r.json()),
      fetch('/api/skills').then(r => r.json()),
      fetch('/api/projects').then(r => r.json()),
      fetch('/api/experience').then(r => r.json()),
      fetch('/api/messages').then(r => r.json()),
      fetch('/api/settings').then(r => r.json()),
    ])
    setProfile(p); setSkills(sk); setProjects(pr); setExperience(ex); setMessages(ms); setSettings(st)
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  const logout = async () => {
    await fetch('/api/auth', { method: 'DELETE' })
    router.push('/admin/login')
    router.refresh()
  }

  const unreadCount = messages.filter(m => !m.read).length
  const sections = Array.from(new Set(NAV_ITEMS.map(n => n.section)))

  return (
    <div className="admin-root">
      {/* Sidebar */}
      <aside className={`admin-sidebar${sidebarOpen ? ' open' : ''}`} role="navigation" aria-label="Admin sidebar">
        <div className="sidebar-header">
          <span className="sidebar-logo">ChitTun</span>
          <span className="sidebar-badge">Admin</span>
        </div>
        <nav className="sidebar-nav">
          {sections.map(section => (
            <div key={section}>
              <div className="nav-section-title" style={{ marginTop: section !== 'Dashboard' ? 16 : 0 }}>{section}</div>
              {NAV_ITEMS.filter(n => n.section === section).map(item => (
                <a
                  key={item.id}
                  href="#"
                  className={`sidebar-link${panel === item.id ? ' active' : ''}`}
                  onClick={e => { e.preventDefault(); setPanel(item.id); setSidebarOpen(false) }}
                >
                  <i className={`fas ${item.icon}`} />
                  {item.label}
                  {item.id === 'messages' && unreadCount > 0 && (
                    <span className="data-item-badge badge-blue" style={{ marginLeft: 'auto', fontSize: 10 }}>{unreadCount}</span>
                  )}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="sidebar-preview-btn" onClick={() => window.open('/', '_blank')}>
            <i className="fas fa-external-link-alt" /> View Public Site
          </button>
          <button className="sidebar-logout" onClick={logout}>
            <i className="fas fa-sign-out-alt" /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        <header className="admin-topbar" role="banner">
          <div className="topbar-left">
            <button className="sidebar-toggle-btn" aria-label="Toggle sidebar" onClick={() => setSidebarOpen(v => !v)}>
              <i className="fas fa-bars" />
            </button>
            <span className="topbar-title">{NAV_ITEMS.find(n => n.id === panel)?.label || 'Dashboard'}</span>
          </div>
          <div className="topbar-right">
            <span className="topbar-time">{time}</span>
            <div className="topbar-avatar">CT</div>
          </div>
        </header>

        <main className="admin-page">
          {panel === 'overview' && <OverviewPanel profile={profile} skills={skills} projects={projects} experience={experience} messages={messages} onNavigate={setPanel} />}
          {panel === 'profile' && <ProfilePanel profile={profile} onSave={fetchAll} toast={toast} />}
          {panel === 'skills' && <SkillsPanel skills={skills} onRefresh={fetchAll} toast={toast} />}
          {panel === 'projects' && <ProjectsPanel projects={projects} onRefresh={fetchAll} toast={toast} />}
          {panel === 'experience' && <ExperiencePanel experience={experience} onRefresh={fetchAll} toast={toast} />}
          {panel === 'messages' && <MessagesPanel messages={messages} onRefresh={fetchAll} toast={toast} />}
          {panel === 'settings' && <SettingsPanel settings={settings} onRefresh={fetchAll} toast={toast} />}
        </main>
      </div>

      {/* Toast container */}
      <div className="toast-container" role="status" aria-live="polite">
        {toasts.map(t => <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />)}
      </div>
    </div>
  )
}
