import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { Search, RefreshCw, Trash2, ChevronLeft, ChevronRight, MessageSquare, Eye } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAdminAuth } from './useAdminAuth'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const STATUSES = ['new', 'read', 'replied', 'resolved']

function StatusBadge({ status }) {
  const map = {
    new: { bg: 'rgba(94,106,210,0.12)', color: '#7C87E0', border: 'rgba(94,106,210,0.25)' },
    read: { bg: 'rgba(255,255,255,0.05)', color: '#8B8B9A', border: 'rgba(255,255,255,0.1)' },
    replied: { bg: 'rgba(34,197,94,0.1)', color: '#22C55E', border: 'rgba(34,197,94,0.25)' },
    resolved: { bg: 'rgba(139,92,246,0.1)', color: '#A78BFA', border: 'rgba(139,92,246,0.25)' },
  }
  const s = map[status] || map.new
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      borderRadius: 99, padding: '3px 10px',
      fontSize: '0.68rem', fontWeight: 700,
      letterSpacing: '0.06em', textTransform: 'uppercase',
      fontFamily: "'JetBrains Mono', monospace",
    }}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function ContactModal({ contact, onClose, onUpdate }) {
  const [status, setStatus] = useState(contact.status)
  const [note, setNote] = useState(contact.adminNote || '')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const token = localStorage.getItem('admin_token')
      await axios.patch(
        `${API}/admin/contacts/${contact._id}`,
        { status, adminNote: note },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      toast.success('Updated!')
      onUpdate()
      onClose()
    } catch {
      toast.error('Failed to update')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div style={{
        background: '#141418', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20, padding: 32, width: '100%', maxWidth: 560,
        boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 24 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'rgba(94,106,210,0.12)', border: '1px solid rgba(94,106,210,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '1rem', color: '#7C87E0',
            flexShrink: 0,
          }}>
            {contact.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#EDEDEF', fontSize: '1.1rem', marginBottom: 2 }}>
              {contact.name}
            </h2>
            <div style={{ color: '#525260', fontSize: '0.8rem' }}>{contact.email} {contact.phone ? `· ${contact.phone}` : ''}</div>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{
            background: 'rgba(255,255,255,0.03)', borderRadius: 10,
            padding: '14px 16px', marginBottom: 4,
          }}>
            <div style={{ color: '#525260', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Reason</div>
            <div style={{ color: '#EDEDEF', fontSize: '0.875rem' }}>{contact.reason}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '14px 16px' }}>
            <div style={{ color: '#525260', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Message</div>
            <div style={{ color: '#EDEDEF', fontSize: '0.875rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{contact.message}</div>
          </div>
        </div>

        {contact.wantsToVolunteer && (
          <div style={{
            background: 'rgba(94,106,210,0.08)', border: '1px solid rgba(94,106,210,0.15)',
            borderRadius: 10, padding: '10px 16px', marginBottom: 16,
            color: '#7C87E0', fontSize: '0.8rem', fontWeight: 600,
          }}>
            🙋 This person wants to volunteer!
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          <div>
            <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Status
            </label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={{
              width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px',
              outline: 'none', fontFamily: "'DM Sans', sans-serif",
            }}>
              {STATUSES.map((s) => <option key={s} value={s} style={{ background: '#141418' }}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Received
            </label>
            <div style={{
              background: 'rgba(255,255,255,0.03)', borderRadius: 10,
              padding: '10px 14px', color: '#8B8B9A', fontSize: '0.875rem',
            }}>
              {format(new Date(contact.createdAt), 'MMM d, yyyy HH:mm')}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Admin Note
          </label>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2}
            placeholder="Internal note..."
            style={{
              width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px',
              outline: 'none', fontFamily: "'DM Sans', sans-serif", resize: 'vertical',
            }} />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{
            padding: '10px 20px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 10, color: '#8B8B9A', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          }}>Cancel</button>
          <button onClick={handleSave} disabled={saving} style={{
            padding: '10px 24px', background: 'linear-gradient(135deg, #5E6AD2, #7C87E0)',
            border: 'none', borderRadius: 10, color: 'white', cursor: 'pointer',
            fontFamily: "'Outfit', sans-serif", fontWeight: 600, opacity: saving ? 0.7 : 1,
          }}>{saving ? 'Saving…' : 'Update'}</button>
        </div>
      </div>
    </div>
  )
}

export default function AdminContacts() {
  useAdminAuth()
  const [contacts, setContacts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const LIMIT = 15

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('admin_token')
      const params = { page, limit: LIMIT }
      if (search) params.search = search
      if (statusFilter) params.status = statusFilter
      const { data } = await axios.get(`${API}/admin/contacts`, {
        params, headers: { Authorization: `Bearer ${token}` },
      })
      setContacts(data.data)
      setTotal(data.total)
    } catch {
      toast.error('Failed to load contacts')
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter])

  useEffect(() => { fetch() }, [fetch])

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return
    try {
      const token = localStorage.getItem('admin_token')
      await axios.delete(`${API}/admin/contacts/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      toast.success('Deleted')
      fetch()
    } catch {
      toast.error('Failed to delete')
    }
  }

  const pages = Math.ceil(total / LIMIT)

  return (
    <AdminLayout>
      {selected && <ContactModal contact={selected} onClose={() => setSelected(null)} onUpdate={fetch} />}

      <div style={{ maxWidth: 1200 }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 1, background: '#5E6AD2' }} />
            <span style={{ color: '#5E6AD2', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Inbox
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.8rem', color: '#EDEDEF', letterSpacing: '-0.03em' }}>
            Contact Messages
          </h1>
          <p style={{ color: '#8B8B9A', fontSize: '0.875rem', marginTop: 4 }}>{total} total messages</p>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#525260' }} />
            <input type="text" placeholder="Search by name or email..."
              value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              style={{
                width: '100%', paddingLeft: 40, padding: '10px 14px 10px 40px',
                background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem',
                outline: 'none', fontFamily: "'DM Sans', sans-serif",
              }} />
          </div>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}
            style={{
              background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10, color: '#8B8B9A', fontSize: '0.875rem',
              padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer',
            }}>
            <option value="">All Statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
          <button onClick={fetch} style={{
            background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 10, color: '#8B8B9A', padding: '10px 14px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.875rem',
          }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {loading ? (
            <div style={{ padding: '64px', textAlign: 'center', color: '#525260' }}>Loading…</div>
          ) : contacts.length === 0 ? (
            <div style={{ padding: '64px', textAlign: 'center', color: '#525260' }}>No messages found</div>
          ) : contacts.map((c) => (
            <div key={c._id} style={{
              background: c.status === 'new' ? 'rgba(94,106,210,0.04)' : 'rgba(20,20,24,0.6)',
              border: c.status === 'new' ? '1px solid rgba(94,106,210,0.15)' : '1px solid rgba(255,255,255,0.05)',
              borderRadius: 12, padding: '16px 20px',
              display: 'flex', alignItems: 'flex-start', gap: 16,
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(94,106,210,0.25)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = c.status === 'new' ? 'rgba(94,106,210,0.15)' : 'rgba(255,255,255,0.05)'}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: 'rgba(94,106,210,0.1)', border: '1px solid rgba(94,106,210,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#7C87E0',
              }}>
                {c.name?.[0]?.toUpperCase()}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                  <span style={{ color: '#EDEDEF', fontWeight: 600, fontSize: '0.9rem' }}>{c.name}</span>
                  <span style={{ color: '#525260', fontSize: '0.78rem' }}>{c.email}</span>
                  {c.wantsToVolunteer && (
                    <span style={{ color: '#7C87E0', fontSize: '0.7rem', background: 'rgba(94,106,210,0.1)', borderRadius: 99, padding: '2px 8px', fontWeight: 700 }}>
                      Volunteer
                    </span>
                  )}
                  <StatusBadge status={c.status} />
                </div>
                <div style={{ color: '#8B8B9A', fontSize: '0.8rem', marginBottom: 2 }}>
                  <strong style={{ color: '#EDEDEF' }}>{c.reason}</strong>
                </div>
                <div style={{ color: '#525260', fontSize: '0.8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 500 }}>
                  {c.message}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                <div style={{ color: '#525260', fontSize: '0.75rem', marginRight: 8, whiteSpace: 'nowrap' }}>
                  {format(new Date(c.createdAt), 'MMM d')}
                </div>
                <button onClick={() => setSelected(c)} style={{
                  background: 'rgba(94,106,210,0.1)', border: '1px solid rgba(94,106,210,0.2)',
                  borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
                  color: '#7C87E0', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <Eye size={13} /> View
                </button>
                <button onClick={() => handleDelete(c._id)} style={{
                  background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.12)',
                  borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: '#EF4444',
                }}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 }}>
            <span style={{ color: '#525260', fontSize: '0.8rem' }}>Page {page} of {pages}</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '6px 12px', cursor: page === 1 ? 'not-allowed' : 'pointer', color: page === 1 ? '#525260' : '#8B8B9A', display: 'flex', alignItems: 'center', gap: 4 }}>
                <ChevronLeft size={14} /> Prev
              </button>
              <button onClick={() => setPage(Math.min(pages, page + 1))} disabled={page === pages}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '6px 12px', cursor: page === pages ? 'not-allowed' : 'pointer', color: page === pages ? '#525260' : '#8B8B9A', display: 'flex', alignItems: 'center', gap: 4 }}>
                Next <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
