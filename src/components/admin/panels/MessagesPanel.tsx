'use client'
import { useState } from 'react'
import type { Message } from '@/types'

interface Props { messages: Message[]; onRefresh: () => void; toast: (msg: string, type?: string) => void }

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return new Date(iso).toLocaleDateString()
}

export default function MessagesPanel({ messages, onRefresh, toast }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null)

  const markRead = async (msg: Message) => {
    if (msg.read) return
    const res = await fetch(`/api/messages/${msg.id}`, { method: 'PATCH' })
    if (res.ok) onRefresh()
  }

  const del = async (msg: Message) => {
    if (!confirm('Delete this message?')) return
    const res = await fetch(`/api/messages/${msg.id}`, { method: 'DELETE' })
    if (res.ok) { onRefresh(); toast('Message deleted.', 'success') }
  }

  const sorted = [...messages].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  const unread = sorted.filter(m => !m.read).length

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Messages <span className="data-item-badge badge-blue" style={{ fontSize: 12, marginLeft: 8 }}>{unread} unread</span></h1>
          <div className="panel-subtitle">Incoming messages from your contact form.</div>
        </div>
      </div>

      {sorted.length === 0 && <div className="empty-state"><i className="fas fa-inbox" /><p>No messages yet.</p></div>}

      {sorted.map(msg => (
        <div key={msg.id} className="message-card" style={{ opacity: msg.read ? 0.6 : 1, cursor: 'pointer' }}
          onClick={() => { setExpanded(expanded === msg.id ? null : msg.id); markRead(msg) }}>
          <div className="message-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {!msg.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', flexShrink: 0 }} />}
              <span className="message-from">{msg.name}</span>
              <span style={{ fontSize: '0.78rem', color: '#8896a8' }}>— {msg.email}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="message-time">{timeAgo(msg.createdAt)}</span>
              <button className="admin-btn admin-btn-danger admin-btn-sm admin-btn-icon"
                onClick={e => { e.stopPropagation(); del(msg) }}><i className="fas fa-trash" /></button>
            </div>
          </div>
          {msg.subject && <div className="message-subject">{msg.subject}</div>}
          <div className="message-body" style={{ maxHeight: expanded === msg.id ? 'none' : '3.6em', overflow: 'hidden' }}>
            {msg.message}
          </div>
          {msg.message.length > 120 && (
            <div style={{ fontSize: '0.78rem', color: '#63b3ed', marginTop: 6 }}>
              {expanded === msg.id ? 'Show less ▲' : 'Read more ▼'}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
