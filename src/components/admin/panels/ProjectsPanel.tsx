'use client'
import { useState } from 'react'
import Image from 'next/image'
import type { Project } from '@/types'

interface Props { projects: Project[]; onRefresh: () => void; toast: (msg: string, type?: string) => void }

function ProjectModal({ project, onClose, onSave }: { project: Partial<Project> | null; onClose: () => void; onSave: (d: Partial<Project>) => void }) {
  const [form, setForm] = useState<Partial<Project>>(project || { featured: false, tech: [] })
  const [techStr, setTechStr] = useState((project?.tech || []).join(', '))
  return (
    <div className="modal-overlay open">
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{project?.id ? 'Edit Project' : 'Add Project'}</span>
          <button className="modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        </div>
        <div className="modal-body">
          <div className="admin-form-group">
            <label className="admin-form-label">Project Title *</label>
            <input className="admin-form-control" value={form.title || ''} placeholder="My Awesome Project"
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label">Description *</label>
            <textarea className="admin-form-control" rows={3} placeholder="Describe your project..."
              value={form.description || ''} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">Category</label>
              <input className="admin-form-control" value={form.category || ''} placeholder="Full Stack, Web App, AI/ML…"
                onChange={e => setForm(p => ({ ...p, category: e.target.value }))} />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Image URL</label>
              <input className="admin-form-control" value={form.image || ''} placeholder="https://..."
                onChange={e => setForm(p => ({ ...p, image: e.target.value }))} />
            </div>
          </div>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">GitHub URL</label>
              <input className="admin-form-control" value={form.github || ''} placeholder="https://github.com/..."
                onChange={e => setForm(p => ({ ...p, github: e.target.value }))} />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Live Demo URL</label>
              <input className="admin-form-control" value={form.live || ''} placeholder="https://..."
                onChange={e => setForm(p => ({ ...p, live: e.target.value }))} />
            </div>
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label">Tech Stack <span style={{ color: '#4e6075', fontWeight: 400 }}>(comma-separated)</span></label>
            <input className="admin-form-control" value={techStr} placeholder="React, Node.js, MongoDB"
              onChange={e => setTechStr(e.target.value)} />
          </div>
          <div className="admin-form-group">
            <div className="toggle-wrap">
              <label className="toggle">
                <input type="checkbox" checked={!!form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} />
                <span className="toggle-slider" />
              </label>
              <span className="toggle-label">Mark as Featured</span>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="admin-btn admin-btn-secondary" onClick={onClose}>Cancel</button>
          <button className="admin-btn admin-btn-primary" onClick={() => onSave({ ...form, tech: techStr.split(',').map(t => t.trim()).filter(Boolean) })}>
            <i className="fas fa-save" /> Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProjectsPanel({ projects, onRefresh, toast }: Props) {
  const [modal, setModal] = useState<{ open: boolean; project: Partial<Project> | null }>({ open: false, project: null })

  const save = async (data: Partial<Project>) => {
    if (!data.title) return toast('Project title is required.', 'error')
    const url = data.id ? `/api/projects/${data.id}` : '/api/projects'
    const method = data.id ? 'PUT' : 'POST'
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    if (res.ok) { onRefresh(); setModal({ open: false, project: null }); toast(`Project "${data.title}" ${data.id ? 'updated' : 'added'}!`, 'success') }
    else toast('Failed to save project.', 'error')
  }

  const del = async (p: Project) => {
    if (!confirm(`Delete "${p.title}"?`)) return
    const res = await fetch(`/api/projects/${p.id}`, { method: 'DELETE' })
    if (res.ok) { onRefresh(); toast('Project deleted.', 'success') }
    else toast('Failed to delete project.', 'error')
  }

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Projects</h1>
          <div className="panel-subtitle">Showcase your best work to the world.</div>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={() => setModal({ open: true, project: null })}>
          <i className="fas fa-plus" /> Add Project
        </button>
      </div>
      <div className="data-list">
        {projects.length === 0 && <div className="empty-state"><i className="fas fa-folder-open" /><p>No projects yet. Add your first project!</p></div>}
        {projects.map(p => (
          <div key={p.id} className="data-item">
            {p.image && <Image src={p.image} alt={p.title} width={52} height={40} unoptimized style={{ borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />}
            <div className="data-item-main">
              <div className="data-item-title">{p.title}</div>
              <div className="data-item-sub">{(p.tech || []).slice(0, 4).join(', ')}</div>
            </div>
            <span className={`data-item-badge ${p.featured ? 'badge-blue' : 'badge-gray'}`}>{p.featured ? '★ Featured' : p.category || 'Project'}</span>
            <div className="data-item-actions">
              <button className="admin-btn admin-btn-secondary admin-btn-sm admin-btn-icon" onClick={() => setModal({ open: true, project: p })}><i className="fas fa-edit" /></button>
              <button className="admin-btn admin-btn-danger admin-btn-sm admin-btn-icon" onClick={() => del(p)}><i className="fas fa-trash" /></button>
            </div>
          </div>
        ))}
      </div>
      {modal.open && <ProjectModal project={modal.project} onClose={() => setModal({ open: false, project: null })} onSave={save} />}
    </div>
  )
}
