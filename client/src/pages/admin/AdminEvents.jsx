import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { Search, RefreshCw, Trash2, Plus, Edit2, ChevronLeft, ChevronRight, X } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAdminAuth } from './useAdminAuth'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const CATEGORIES = ['Football', 'Cricket', 'Kabaddi', 'Athletics', 'Basketball', 'Volleyball', 'Other']
const EVENT_STATUSES = ['draft', 'published', 'registration_closed', 'ongoing', 'completed', 'cancelled']

function StatusBadge({ status }) {
  const map = {
    draft: { bg: 'rgba(255,255,255,0.05)', color: '#8B8B9A', border: 'rgba(255,255,255,0.1)' },
    published: { bg: 'rgba(34,197,94,0.1)', color: '#22C55E', border: 'rgba(34,197,94,0.25)' },
    registration_closed: { bg: 'rgba(245,158,11,0.1)', color: '#F59E0B', border: 'rgba(245,158,11,0.25)' },
    ongoing: { bg: 'rgba(94,106,210,0.12)', color: '#7C87E0', border: 'rgba(94,106,210,0.25)' },
    completed: { bg: 'rgba(139,92,246,0.1)', color: '#A78BFA', border: 'rgba(139,92,246,0.25)' },
    cancelled: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444', border: 'rgba(239,68,68,0.25)' },
  }
  const s = map[status] || map.draft
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      borderRadius: 99, padding: '3px 10px',
      fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.06em',
      textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace",
    }}>
      {status.replace('_', ' ')}
    </span>
  )
}

const BLANK_EVENT = {
  title: '', slug: '', category: 'Football', description: '',
  startDate: '', endDate: '', registrationDeadline: '',
  venue: '', registrationType: 'team', teamFee: 0, individualFee: 0,
  maxTeams: 0, maxParticipants: 0, status: 'draft', featured: false,
}

function EventModal({ event, onClose, onSave }) {
  const [form, setForm] = useState(event || BLANK_EVENT)
  const [saving, setSaving] = useState(false)
  const isEdit = !!event?._id

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSave = async () => {
    if (!form.title || !form.slug || !form.description || !form.venue || !form.startDate || !form.endDate || !form.registrationDeadline) {
      toast.error('Please fill all required fields')
      return
    }
    setSaving(true)
    try {
      const token = localStorage.getItem('admin_token')
      if (isEdit) {
        await axios.patch(`${API}/admin/events/${event._id}`, form, { headers: { Authorization: `Bearer ${token}` } })
      } else {
        await axios.post(`${API}/admin/events`, form, { headers: { Authorization: `Bearer ${token}` } })
      }
      toast.success(isEdit ? 'Event updated!' : 'Event created!')
      onSave()
      onClose()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save')
    } finally {
      setSaving(false)
    }
  }

  const field = (label, key, type = 'text', required = false) => (
    <div>
      <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.75rem', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}{required && <span style={{ color: '#EF4444' }}> *</span>}
      </label>
      <input type={type} value={form[key] || ''} onChange={(e) => set(key, type === 'number' ? +e.target.value : e.target.value)}
        style={{
          width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px',
          outline: 'none', fontFamily: "'DM Sans', sans-serif",
        }} />
    </div>
  )

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      padding: '40px 24px', overflowY: 'auto',
    }}>
      <div style={{
        background: '#141418', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20, padding: 32, width: '100%', maxWidth: 640,
        boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#EDEDEF', fontSize: '1.2rem' }}>
            {isEdit ? 'Edit Event' : 'Create New Event'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#525260' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ gridColumn: '1 / -1' }}>{field('Event Title', 'title', 'text', true)}</div>
          <div style={{ gridColumn: '1 / -1' }}>{field('Slug (URL)', 'slug', 'text', true)}</div>

          <div>
            <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.75rem', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Category *</label>
            <select value={form.category} onChange={(e) => set('category', e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}>
              {CATEGORIES.map((c) => <option key={c} value={c} style={{ background: '#141418' }}>{c}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.75rem', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</label>
            <select value={form.status} onChange={(e) => set('status', e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}>
              {EVENT_STATUSES.map((s) => <option key={s} value={s} style={{ background: '#141418' }}>{s.replace('_', ' ')}</option>)}
            </select>
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.75rem', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Description *</label>
            <textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={3} style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif", resize: 'vertical' }} />
          </div>

          {field('Venue', 'venue', 'text', true)}
          {field('Registration Type', 'registrationType')}

          {field('Start Date', 'startDate', 'date', true)}
          {field('End Date', 'endDate', 'date', true)}
          <div style={{ gridColumn: '1 / -1' }}>{field('Registration Deadline', 'registrationDeadline', 'date', true)}</div>

          {field('Team Fee (₹)', 'teamFee', 'number')}
          {field('Individual Fee (₹)', 'individualFee', 'number')}
          {field('Max Teams (0 = unlimited)', 'maxTeams', 'number')}
          {field('Max Participants', 'maxParticipants', 'number')}

          <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 10 }}>
            <input type="checkbox" id="featured" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} style={{ width: 16, height: 16, cursor: 'pointer', accentColor: '#5E6AD2' }} />
            <label htmlFor="featured" style={{ color: '#EDEDEF', fontSize: '0.875rem', cursor: 'pointer' }}>Featured event</label>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 24 }}>
          <button onClick={onClose} style={{ padding: '10px 20px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#8B8B9A', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Cancel</button>
          <button onClick={handleSave} disabled={saving} style={{ padding: '10px 28px', background: 'linear-gradient(135deg, #5E6AD2, #7C87E0)', border: 'none', borderRadius: 10, color: 'white', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600, opacity: saving ? 0.7 : 1 }}>
            {saving ? 'Saving…' : isEdit ? 'Update Event' : 'Create Event'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminEvents() {
  useAdminAuth()
  const [events, setEvents] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null) // null | 'create' | eventObj
  const LIMIT = 12

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('admin_token')
      const params = { page, limit: LIMIT }
      if (search) params.search = search
      if (statusFilter) params.status = statusFilter
      const { data } = await axios.get(`${API}/admin/events`, {
        params, headers: { Authorization: `Bearer ${token}` },
      })
      setEvents(data.data)
      setTotal(data.total)
    } catch {
      toast.error('Failed to load events')
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter])

  useEffect(() => { fetch() }, [fetch])

  const handleDelete = async (id) => {
    if (!confirm('Delete this event? All related data may be affected.')) return
    try {
      const token = localStorage.getItem('admin_token')
      await axios.delete(`${API}/admin/events/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      toast.success('Event deleted')
      fetch()
    } catch {
      toast.error('Failed to delete')
    }
  }

  const pages = Math.ceil(total / LIMIT)

  return (
    <AdminLayout>
      {modal !== null && (
        <EventModal
          event={modal === 'create' ? null : modal}
          onClose={() => setModal(null)}
          onSave={fetch}
        />
      )}

      <div style={{ maxWidth: 1200 }}>
        <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <div style={{ width: 20, height: 1, background: '#5E6AD2' }} />
              <span style={{ color: '#5E6AD2', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Management
              </span>
            </div>
            <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.8rem', color: '#EDEDEF', letterSpacing: '-0.03em' }}>
              Events
            </h1>
            <p style={{ color: '#8B8B9A', fontSize: '0.875rem', marginTop: 4 }}>{total} total events</p>
          </div>
          <button onClick={() => setModal('create')} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'linear-gradient(135deg, #5E6AD2, #7C87E0)',
            border: 'none', borderRadius: 10, padding: '10px 20px',
            color: 'white', cursor: 'pointer',
            fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '0.875rem',
            boxShadow: '0 4px 16px rgba(94,106,210,0.3)',
          }}>
            <Plus size={16} /> New Event
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#525260' }} />
            <input type="text" placeholder="Search events..."
              value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              style={{ width: '100%', paddingLeft: 40, padding: '10px 14px 10px 40px', background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
          </div>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}
            style={{ background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#8B8B9A', fontSize: '0.875rem', padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' }}>
            <option value="">All Statuses</option>
            {EVENT_STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
          <button onClick={fetch} style={{ background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#8B8B9A', padding: '10px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.875rem' }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        <div style={{ background: 'rgba(20,20,24,0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', fontFamily: "'DM Sans', sans-serif" }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {['Event', 'Category', 'Venue', 'Start Date', 'Fee', 'Status', 'Featured', 'Actions'].map((h) => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#525260', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap', fontFamily: "'JetBrains Mono', monospace" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={8} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>Loading…</td></tr>
                ) : events.length === 0 ? (
                  <tr><td colSpan={8} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>No events found</td></tr>
                ) : events.map((ev) => (
                  <tr key={ev._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.12s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 16px', maxWidth: 200 }}>
                      <div style={{ color: '#EDEDEF', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ev.title}</div>
                      <div style={{ color: '#525260', fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace' " }}>{ev.slug}</div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#8B8B9A', whiteSpace: 'nowrap' }}>
                      <span style={{ background: 'rgba(94,106,210,0.08)', color: '#7C87E0', borderRadius: 99, padding: '2px 10px', fontSize: '0.75rem', fontWeight: 600 }}>{ev.category}</span>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#8B8B9A', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ev.venue}</td>
                    <td style={{ padding: '14px 16px', color: '#8B8B9A', whiteSpace: 'nowrap', fontSize: '0.8rem' }}>
                      {ev.startDate ? format(new Date(ev.startDate), 'MMM d, yyyy') : '—'}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#EDEDEF', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                      {ev.teamFee > 0 ? `₹${ev.teamFee}` : 'Free'}
                    </td>
                    <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}><StatusBadge status={ev.status} /></td>
                    <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                      {ev.featured ? <span style={{ color: '#F59E0B', fontSize: '1rem' }}>★</span> : <span style={{ color: '#525260', fontSize: '1rem' }}>☆</span>}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => setModal(ev)} style={{ background: 'rgba(94,106,210,0.1)', border: '1px solid rgba(94,106,210,0.2)', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#7C87E0', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.78rem' }}>
                          <Edit2 size={12} /> Edit
                        </button>
                        <button onClick={() => handleDelete(ev._id)} style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: '#EF4444' }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 && (
            <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#525260', fontSize: '0.8rem' }}>Page {page} of {pages} · {total} events</span>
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
      </div>
    </AdminLayout>
  )
}
