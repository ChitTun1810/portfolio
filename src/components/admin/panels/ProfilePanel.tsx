'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import type { Profile } from '@/types'

interface Props { profile: Profile | null; onSave: () => void; toast: (msg: string, type?: string) => void }

const FIELDS = ['name','title','tagline','bio','location','email','phone','github','linkedin','twitter','website','experience_years','projects_count','clients_count','avatar','cv_url'] as const

export default function ProfilePanel({ profile, onSave, toast }: Props) {
  const [form, setForm] = useState<Partial<Profile>>({})
  const [roles, setRoles] = useState('')
  const [saving, setSaving] = useState(false)

  // CV Upload state
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (profile) {
      const f: Partial<Profile> = {}
      FIELDS.forEach(k => { f[k] = (profile[k] as string) || '' })
      setForm(f)
      setRoles((profile.roles || []).join('\n'))
    }
  }, [profile])

  const save = async () => {
    setSaving(true)
    try {
      const body = { ...form, roles: roles.split('\n').map(r => r.trim()).filter(Boolean) }
      const res = await fetch('/api/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      if (res.ok) { onSave(); toast('Profile saved!', 'success') }
      else toast('Failed to save profile.', 'error')
    } finally { setSaving(false) }
  }

  const uploadCV = async () => {
    if (!cvFile) return toast('Please select a PDF file first.', 'error')
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('cv', cvFile)
      const res = await fetch('/api/upload/cv', { method: 'POST', body: fd })
      const data = await res.json()
      if (res.ok) {
        setForm(prev => ({ ...prev, cv_url: data.url }))
        setCvFile(null)
        if (fileInputRef.current) fileInputRef.current.value = ''
        onSave()
        toast(`CV uploaded! (${(data.size / 1024).toFixed(0)} KB)`, 'success')
      } else {
        toast(data.error || 'Upload failed.', 'error')
      }
    } finally { setUploading(false) }
  }

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file?.type === 'application/pdf') setCvFile(file)
    else toast('Only PDF files are allowed.', 'error')
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file?.type === 'application/pdf') setCvFile(file)
    else if (file) toast('Only PDF files are allowed.', 'error')
  }

  const field = (key: string, label: string, type = 'text', placeholder = '') => (
    <div className="admin-form-group" key={key}>
      <label className="admin-form-label" htmlFor={`pf-${key}`}>{label}</label>
      <input className="admin-form-control" id={`pf-${key}`} type={type} placeholder={placeholder}
        value={(form as Record<string, string>)[key] || ''}
        onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))} />
    </div>
  )

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Profile</h1>
          <div className="panel-subtitle">Edit your personal information.</div>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={save} disabled={saving}>
          <i className="fas fa-save" /> {saving ? 'Saving…' : 'Save Profile'}
        </button>
      </div>

      {/* ── CV Upload Card ──────────────────────────────────────────────────── */}
      <div className="admin-card" style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>
          <i className="fas fa-file-pdf" style={{ color: 'var(--accent)', marginRight: 8 }} />
          CV / Resume Upload
        </div>
        <div style={{ fontSize: '0.82rem', color: '#8896a8', marginBottom: 20 }}>
          Upload your CV as a PDF. It will be saved and made available for download on your portfolio.
        </div>

        {/* Current CV */}
        {form.cv_url && form.cv_url !== '#' && (
          <div className="cv-current">
            <i className="fas fa-file-pdf" style={{ color: 'var(--accent)', fontSize: '1.4rem' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Current CV</div>
              <div style={{ fontSize: '0.78rem', color: '#8896a8', marginTop: 2 }}>{form.cv_url}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <a
                href={form.cv_url}
                download="ChitTun-CV.pdf"
                className="admin-btn admin-btn-secondary admin-btn-sm"
                title="Download current CV"
              >
                <i className="fas fa-download" /> Download
              </a>
              <a
                href={form.cv_url}
                target="_blank"
                rel="noreferrer"
                className="admin-btn admin-btn-secondary admin-btn-sm"
                title="View in browser"
              >
                <i className="fas fa-eye" /> View
              </a>
            </div>
          </div>
        )}

        {/* Drop zone */}
        <div
          className={`cv-dropzone${dragOver ? ' drag-over' : ''}`}
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleFileDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            style={{ display: 'none' }}
            onChange={handleFileChange}
            id="cv-file-input"
          />
          {cvFile ? (
            <>
              <i className="fas fa-file-pdf" style={{ fontSize: '2rem', color: 'var(--accent)' }} />
              <div style={{ fontWeight: 600, marginTop: 8 }}>{cvFile.name}</div>
              <div style={{ fontSize: '0.78rem', color: '#8896a8', marginTop: 4 }}>
                {(cvFile.size / 1024).toFixed(0)} KB · Ready to upload
              </div>
            </>
          ) : (
            <>
              <i className="fas fa-cloud-upload-alt" style={{ fontSize: '2rem', color: '#4e6075' }} />
              <div style={{ fontWeight: 600, marginTop: 8 }}>
                {dragOver ? 'Drop PDF here!' : 'Drag & drop your CV PDF here'}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#8896a8', marginTop: 4 }}>or click to browse · PDF only · Max 10 MB</div>
            </>
          )}
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <button
            className="admin-btn admin-btn-primary"
            onClick={uploadCV}
            disabled={!cvFile || uploading}
            style={{ flex: 1, justifyContent: 'center' }}
          >
            {uploading
              ? <><i className="fas fa-spinner fa-spin" /> Uploading…</>
              : <><i className="fas fa-upload" /> Upload CV</>
            }
          </button>
          {cvFile && (
            <button
              className="admin-btn admin-btn-secondary"
              onClick={() => { setCvFile(null); if (fileInputRef.current) fileInputRef.current.value = '' }}
            >
              <i className="fas fa-times" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* ── Profile Form ────────────────────────────────────────────────────── */}
      <div className="admin-card">
        {/* Avatar preview */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, paddingBottom: 24, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="avatar-preview">
            {form.avatar && <Image src={form.avatar} alt="Avatar" width={64} height={64} unoptimized style={{ objectFit: 'cover' }} />}
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>Profile Photo</div>
            <div style={{ fontSize: '0.82rem', color: '#8896a8' }}>Paste an image URL below to update your avatar.</div>
          </div>
        </div>

        <div className="admin-form-section">
          <div className="admin-form-section-title">Basic Info</div>
          <div className="admin-form-grid">
            {field('name', 'Full Name', 'text', 'Chit Tun')}
            {field('title', 'Job Title', 'text', 'Senior Software Developer')}
          </div>
          {field('tagline', 'Tagline', 'text', 'Building scalable cloud-powered applications...')}
          <div className="admin-form-group">
            <label className="admin-form-label" htmlFor="pf-bio">Bio</label>
            <textarea className="admin-form-control" id="pf-bio" rows={4} placeholder="Tell the world about yourself..."
              value={form.bio || ''} onChange={e => setForm(prev => ({ ...prev, bio: e.target.value }))} />
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label" htmlFor="pf-roles">
              Typewriter Roles <span style={{ color: '#4e6075', fontWeight: 400 }}>(one per line)</span>
            </label>
            <textarea className="admin-form-control" id="pf-roles" rows={4} placeholder="Senior Software Developer&#10;Full Stack Engineer"
              value={roles} onChange={e => setRoles(e.target.value)} />
          </div>
        </div>

        <div className="admin-form-section">
          <div className="admin-form-section-title">Contact &amp; Location</div>
          <div className="admin-form-grid">
            {field('email', 'Email', 'email', 'you@example.com')}
            {field('phone', 'Phone', 'text', '+95 9 ...')}
          </div>
          {field('location', 'Location', 'text', 'Yangon, Myanmar')}
        </div>

        <div className="admin-form-section">
          <div className="admin-form-section-title">Stats</div>
          <div className="admin-form-grid">
            {field('experience_years', 'Years of Experience', 'text', '3+')}
            {field('projects_count', 'Projects Count', 'text', '10+')}
            {field('clients_count', 'Clients Count', 'text', '4+')}
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label" htmlFor="pf-cv_url">CV URL <span style={{ color: '#4e6075', fontWeight: 400 }}>(auto-filled by upload above)</span></label>
            <input className="admin-form-control" id="pf-cv_url" type="text" placeholder="/ChitTun-CV.pdf or https://..."
              value={(form.cv_url) || ''}
              onChange={e => setForm(prev => ({ ...prev, cv_url: e.target.value }))} />
          </div>
        </div>

        <div className="admin-form-section">
          <div className="admin-form-section-title">Social Links</div>
          <div className="admin-form-grid">
            {field('github', 'GitHub', 'text', 'https://github.com/...')}
            {field('linkedin', 'LinkedIn', 'text', 'https://linkedin.com/in/...')}
            {field('twitter', 'Twitter', 'text', 'https://twitter.com/...')}
            {field('website', 'Website', 'text', 'https://...')}
          </div>
        </div>

        <div className="admin-form-section">
          <div className="admin-form-section-title">Avatar</div>
          {field('avatar', 'Avatar Image URL', 'text', 'https://...')}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="admin-btn admin-btn-primary" onClick={save} disabled={saving}>
            <i className="fas fa-save" /> {saving ? 'Saving…' : 'Save All Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
