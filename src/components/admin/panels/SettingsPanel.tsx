'use client'
import { useState, useEffect } from 'react'
import type { Settings } from '@/types'

interface Props { settings: Settings | null; onRefresh: () => void; toast: (msg: string, type?: string) => void }

export default function SettingsPanel({ settings, onRefresh, toast }: Props) {
  const [form, setForm] = useState({ siteTitle: '', metaDescription: '', maintenanceMode: false })
  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' })
  const [savingGeneral, setSavingGeneral] = useState(false)
  const [savingPwd, setSavingPwd] = useState(false)

  useEffect(() => {
    if (settings) {
      setForm({ siteTitle: settings.siteTitle, metaDescription: settings.metaDescription, maintenanceMode: settings.maintenanceMode })
    }
  }, [settings])

  const saveGeneral = async () => {
    setSavingGeneral(true)
    try {
      const res = await fetch('/api/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (res.ok) { onRefresh(); toast('Settings saved!', 'success') }
      else toast('Failed to save settings.', 'error')
    } finally { setSavingGeneral(false) }
  }

  const changePassword = async () => {
    if (!pwd.current || !pwd.next) return toast('Please fill in all password fields.', 'error')
    if (pwd.next !== pwd.confirm) return toast('Passwords do not match.', 'error')
    if (pwd.next.length < 6) return toast('New password must be at least 6 characters.', 'error')
    setSavingPwd(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: pwd.current, newPassword: pwd.next }),
      })
      const data = await res.json()
      if (res.ok) { setPwd({ current: '', next: '', confirm: '' }); toast('Password changed!', 'success') }
      else toast(data.error || 'Failed to change password.', 'error')
    } finally { setSavingPwd(false) }
  }

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Settings</h1>
          <div className="panel-subtitle">Manage your site settings and admin security.</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* General */}
        <div className="admin-card">
          <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 20 }}>⚙️ General Settings</div>
          <div className="admin-form-group">
            <label className="admin-form-label">Site Title</label>
            <input className="admin-form-control" value={form.siteTitle} onChange={e => setForm(p => ({ ...p, siteTitle: e.target.value }))} />
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label">Meta Description</label>
            <textarea className="admin-form-control" rows={2} value={form.metaDescription} onChange={e => setForm(p => ({ ...p, metaDescription: e.target.value }))} />
          </div>
          <div className="admin-form-group">
            <div className="toggle-wrap">
              <label className="toggle">
                <input type="checkbox" checked={form.maintenanceMode} onChange={e => setForm(p => ({ ...p, maintenanceMode: e.target.checked }))} />
                <span className="toggle-slider" />
              </label>
              <span className="toggle-label" style={{ color: form.maintenanceMode ? 'var(--red)' : undefined }}>
                Maintenance Mode {form.maintenanceMode && '(Public site is hidden)'}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="admin-btn admin-btn-primary" onClick={saveGeneral} disabled={savingGeneral}>
              <i className="fas fa-save" /> {savingGeneral ? 'Saving…' : 'Save Settings'}
            </button>
          </div>
        </div>

        {/* Password */}
        <div className="admin-card">
          <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 20 }}>🔒 Change Password</div>
          <div className="admin-form-group">
            <label className="admin-form-label">Current Password</label>
            <input type="password" className="admin-form-control" value={pwd.current} onChange={e => setPwd(p => ({ ...p, current: e.target.value }))} />
          </div>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">New Password</label>
              <input type="password" className="admin-form-control" value={pwd.next} onChange={e => setPwd(p => ({ ...p, next: e.target.value }))} />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Confirm New Password</label>
              <input type="password" className="admin-form-control" value={pwd.confirm} onChange={e => setPwd(p => ({ ...p, confirm: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="admin-btn admin-btn-primary" onClick={changePassword} disabled={savingPwd}>
              <i className="fas fa-key" /> {savingPwd ? 'Saving…' : 'Change Password'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
