'use client'
import { useState } from 'react'
import type { Experience } from '@/types'

interface Props { experience: Experience[]; onRefresh: () => void; toast: (msg: string, type?: string) => void }

function ExpModal({ exp, onClose, onSave }: { exp: Partial<Experience> | null; onClose: () => void; onSave: (d: Partial<Experience>) => void }) {
  const [form, setForm] = useState<Partial<Experience>>(exp || { type: 'work', skills: [] })
  const [skillStr, setSkillStr] = useState((exp?.skills || []).join(', '))
  return (
    <div className="modal-overlay open">
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{exp?.id ? 'Edit Experience' : 'Add Experience'}</span>
          <button className="modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        </div>
        <div className="modal-body">
          <div className="admin-form-group">
            <label className="admin-form-label">Type</label>
            <select className="admin-form-control" value={form.type || 'work'} onChange={e => setForm(p => ({ ...p, type: e.target.value as 'work' | 'education' }))}>
              <option value="work">Work</option>
              <option value="education">Education</option>
            </select>
          </div>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">Title *</label>
              <input className="admin-form-control" value={form.title || ''} placeholder="Software Developer"
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Company / School *</label>
              <input className="admin-form-control" value={form.company || ''} placeholder="Tech Co."
                onChange={e => setForm(p => ({ ...p, company: e.target.value }))} />
            </div>
          </div>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">Period</label>
              <input className="admin-form-control" value={form.period || ''} placeholder="2022 – 2024"
                onChange={e => setForm(p => ({ ...p, period: e.target.value }))} />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Location</label>
              <input className="admin-form-control" value={form.location || ''} placeholder="Yangon, Myanmar"
                onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
            </div>
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label">Description</label>
            <textarea className="admin-form-control" rows={3} value={form.description || ''} placeholder="Describe your role..."
              onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label">Skills <span style={{ color: '#4e6075', fontWeight: 400 }}>(comma-separated)</span></label>
            <input className="admin-form-control" value={skillStr} placeholder="React, Node.js, MongoDB"
              onChange={e => setSkillStr(e.target.value)} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="admin-btn admin-btn-secondary" onClick={onClose}>Cancel</button>
          <button className="admin-btn admin-btn-primary" onClick={() => onSave({ ...form, skills: skillStr.split(',').map(s => s.trim()).filter(Boolean) })}>
            <i className="fas fa-save" /> Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ExperiencePanel({ experience, onRefresh, toast }: Props) {
  const [modal, setModal] = useState<{ open: boolean; exp: Partial<Experience> | null }>({ open: false, exp: null })

  const save = async (data: Partial<Experience>) => {
    if (!data.title || !data.company) return toast('Title and company are required.', 'error')
    const url = data.id ? `/api/experience/${data.id}` : '/api/experience'
    const method = data.id ? 'PUT' : 'POST'
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    if (res.ok) { onRefresh(); setModal({ open: false, exp: null }); toast('Experience saved!', 'success') }
    else toast('Failed to save experience.', 'error')
  }

  const del = async (exp: Experience) => {
    if (!confirm(`Delete "${exp.title}"?`)) return
    const res = await fetch(`/api/experience/${exp.id}`, { method: 'DELETE' })
    if (res.ok) { onRefresh(); toast('Deleted.', 'success') }
    else toast('Failed to delete.', 'error')
  }

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Experience &amp; Education</h1>
          <div className="panel-subtitle">Manage your work history and academic background.</div>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={() => setModal({ open: true, exp: null })}>
          <i className="fas fa-plus" /> Add Entry
        </button>
      </div>
      <div className="data-list">
        {experience.length === 0 && <div className="empty-state"><i className="fas fa-briefcase" /><p>No experience entries yet.</p></div>}
        {experience.map(e => (
          <div key={e.id} className="data-item">
            <div className="data-item-main">
              <div className="data-item-title">{e.title}</div>
              <div className="data-item-sub">{e.company} · {e.location} · {e.period}</div>
            </div>
            <span className={`data-item-badge ${e.type === 'work' ? 'badge-blue' : 'badge-purple'}`}>
              {e.type === 'work' ? '💼 Work' : '🎓 Education'}
            </span>
            <div className="data-item-actions">
              <button className="admin-btn admin-btn-secondary admin-btn-sm admin-btn-icon" onClick={() => setModal({ open: true, exp: e })}><i className="fas fa-edit" /></button>
              <button className="admin-btn admin-btn-danger admin-btn-sm admin-btn-icon" onClick={() => del(e)}><i className="fas fa-trash" /></button>
            </div>
          </div>
        ))}
      </div>
      {modal.open && <ExpModal exp={modal.exp} onClose={() => setModal({ open: false, exp: null })} onSave={save} />}
    </div>
  )
}
