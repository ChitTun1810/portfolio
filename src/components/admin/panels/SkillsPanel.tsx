'use client'
import { useState } from 'react'
import type { Skill } from '@/types'

interface Props { skills: Skill[]; onRefresh: () => void; toast: (msg: string, type?: string) => void }

const CATEGORIES = ['Language', 'Framework', 'Database', 'Tool', 'Other']

function SkillModal({ skill, onClose, onSave }: { skill: Partial<Skill> | null; onClose: () => void; onSave: (data: Partial<Skill>) => void }) {
  const [form, setForm] = useState<Partial<Skill>>(skill || { level: 80, category: 'Language', icon: 'devicon-javascript-plain' })
  return (
    <div className="modal-overlay open">
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{skill?.id ? 'Edit Skill' : 'Add Skill'}</span>
          <button className="modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        </div>
        <div className="modal-body">
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">Skill Name *</label>
              <input className="admin-form-control" value={form.name || ''} placeholder="e.g. JavaScript"
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Category *</label>
              <select className="admin-form-control" value={form.category || 'Language'} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label">DevIcon Class <span style={{ color: '#4e6075', fontWeight: 400 }}>(from devicon.dev)</span></label>
            <input className="admin-form-control" value={form.icon || ''} placeholder="devicon-javascript-plain"
              onChange={e => setForm(p => ({ ...p, icon: e.target.value }))} />
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
              Proficiency <span style={{ color: '#63b3ed' }}>{form.level || 80}%</span>
            </label>
            <input type="range" className="admin-form-range" min={1} max={100} value={form.level || 80}
              onChange={e => setForm(p => ({ ...p, level: +e.target.value }))} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="admin-btn admin-btn-secondary" onClick={onClose}>Cancel</button>
          <button className="admin-btn admin-btn-primary" onClick={() => onSave(form)}><i className="fas fa-save" /> Save</button>
        </div>
      </div>
    </div>
  )
}

export default function SkillsPanel({ skills, onRefresh, toast }: Props) {
  const [modal, setModal] = useState<{ open: boolean; skill: Partial<Skill> | null }>({ open: false, skill: null })

  const save = async (data: Partial<Skill>) => {
    if (!data.name) return toast('Skill name is required.', 'error')
    const url = data.id ? `/api/skills/${data.id}` : '/api/skills'
    const method = data.id ? 'PUT' : 'POST'
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    if (res.ok) { onRefresh(); setModal({ open: false, skill: null }); toast(`Skill "${data.name}" ${data.id ? 'updated' : 'added'}!`, 'success') }
    else toast('Failed to save skill.', 'error')
  }

  const del = async (skill: Skill) => {
    if (!confirm(`Delete "${skill.name}"?`)) return
    const res = await fetch(`/api/skills/${skill.id}`, { method: 'DELETE' })
    if (res.ok) { onRefresh(); toast('Skill deleted.', 'success') }
    else toast('Failed to delete skill.', 'error')
  }

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Skills</h1>
          <div className="panel-subtitle">Manage your technical skills and proficiency levels.</div>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={() => setModal({ open: true, skill: null })}>
          <i className="fas fa-plus" /> Add Skill
        </button>
      </div>
      <div className="data-list">
        {skills.length === 0 && <div className="empty-state"><i className="fas fa-code" /><p>No skills yet. Add your first skill!</p></div>}
        {skills.map(s => (
          <div key={s.id} className="data-item">
            <div className="data-item-main">
              <div className="data-item-title"><i className={`${s.icon} colored`} style={{ marginRight: 6 }} />{s.name}</div>
              <div className="data-item-sub">{s.category} · {s.level}%</div>
              <div className="level-bar" style={{ width: 140, marginTop: 6 }}><div className="level-fill" style={{ width: `${s.level}%` }} /></div>
            </div>
            <span className="data-item-badge badge-blue">{s.category}</span>
            <div className="data-item-actions">
              <button className="admin-btn admin-btn-secondary admin-btn-sm admin-btn-icon" onClick={() => setModal({ open: true, skill: s })}><i className="fas fa-edit" /></button>
              <button className="admin-btn admin-btn-danger admin-btn-sm admin-btn-icon" onClick={() => del(s)}><i className="fas fa-trash" /></button>
            </div>
          </div>
        ))}
      </div>
      {modal.open && <SkillModal skill={modal.skill} onClose={() => setModal({ open: false, skill: null })} onSave={save} />}
    </div>
  )
}
