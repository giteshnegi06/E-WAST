import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import {
  Search, ChevronLeft, ChevronRight, CheckCircle, XCircle,
  Clock, Filter, RefreshCw, Trash2, Eye, SlidersHorizontal,
} from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAdminAuth } from './useAdminAuth'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const STATUS_OPTIONS = ['', 'pending_payment', 'pending_approval', 'approved', 'rejected', 'cancelled']

function StatusBadge({ status }) {
  const map = {
    pending_payment: { label: 'Pending Payment', bg: 'rgba(245,158,11,0.12)', color: '#F59E0B', border: 'rgba(245,158,11,0.25)' },
    pending_approval: { label: 'Pending Review', bg: 'rgba(94,106,210,0.12)', color: '#7C87E0', border: 'rgba(94,106,210,0.25)' },
    approved: { label: 'Approved', bg: 'rgba(34,197,94,0.1)', color: '#22C55E', border: 'rgba(34,197,94,0.25)' },
    rejected: { label: 'Rejected', bg: 'rgba(239,68,68,0.1)', color: '#EF4444', border: 'rgba(239,68,68,0.25)' },
    cancelled: { label: 'Cancelled', bg: 'rgba(82,82,96,0.12)', color: '#8B8B9A', border: 'rgba(82,82,96,0.25)' },
  }
  const s = map[status] || map.pending_payment
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      borderRadius: 99, padding: '3px 10px',
      fontSize: '0.68rem', fontWeight: 700,
      letterSpacing: '0.06em', textTransform: 'uppercase',
      fontFamily: "'JetBrains Mono', monospace",
      whiteSpace: 'nowrap',
    }}>{s.label}</span>
  )
}

function Modal({ reg, onClose, onUpdate }) {
  const [status, setStatus] = useState(reg.status)
  const [note, setNote] = useState(reg.adminNote || '')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const token = localStorage.getItem('admin_token')
      await axios.patch(
        `${API}/admin/registrations/${reg._id}/status`,
        { status, adminNote: note },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      toast.success('Registration updated!')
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
        background: '#141418',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20,
        padding: 32,
        width: '100%', maxWidth: 520,
        boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
      }}>
        <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#EDEDEF', fontSize: '1.2rem', marginBottom: 4 }}>
          Review Registration
        </h2>
        <p style={{ color: '#525260', fontSize: '0.8rem', marginBottom: 24 }}>ID: {reg.uniqueId}</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {[
            ['Captain', reg.captainName],
            ['Email', reg.captainEmail],
            ['Phone', reg.captainPhone],
            ['Team', reg.teamName || 'Individual'],
            ['Sport', reg.sport || '—'],
            ['Members', reg.members?.length || 0],
            ['Event', reg.event?.title || '—'],
            ['Type', reg.type],
          ].map(([k, v]) => (
            <div key={k} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '10px 14px' }}>
              <div style={{ color: '#525260', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{k}</div>
              <div style={{ color: '#EDEDEF', fontSize: '0.85rem' }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Update Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              width: '100%', background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10,
              color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px',
              outline: 'none', fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {STATUS_OPTIONS.filter(Boolean).map((s) => (
              <option key={s} value={s} style={{ background: '#141418' }}>{s.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', color: '#8B8B9A', fontSize: '0.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Admin Note
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="Optional note for this decision..."
            style={{
              width: '100%', background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10,
              color: '#EDEDEF', fontSize: '0.875rem', padding: '10px 14px',
              outline: 'none', fontFamily: "'DM Sans', sans-serif",
              resize: 'vertical',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px', background: 'transparent',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10,
              color: '#8B8B9A', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}
          >Cancel</button>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              padding: '10px 24px',
              background: 'linear-gradient(135deg, #5E6AD2, #7C87E0)',
              border: 'none', borderRadius: 10,
              color: 'white', cursor: 'pointer',
              fontFamily: "'Outfit', sans-serif", fontWeight: 600,
              opacity: saving ? 0.7 : 1,
            }}
          >{saving ? 'Saving…' : 'Save Changes'}</button>
        </div>
      </div>
    </div>
  )
}

export default function AdminRegistrations() {
  useAdminAuth()
  const [registrations, setRegistrations] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const LIMIT = 15

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('admin_token')
      const params = { page, limit: LIMIT }
      if (search) params.search = search
      if (status) params.status = status
      const { data } = await axios.get(`${API}/admin/registrations`, {
        params,
        headers: { Authorization: `Bearer ${token}` },
      })
      setRegistrations(data.data)
      setTotal(data.total)
    } catch {
      toast.error('Failed to load registrations')
    } finally {
      setLoading(false)
    }
  }, [page, search, status])

  useEffect(() => { fetch() }, [fetch])

  const handleDelete = async (id) => {
    if (!confirm('Delete this registration? This cannot be undone.')) return
    try {
      const token = localStorage.getItem('admin_token')
      await axios.delete(`${API}/admin/registrations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Deleted')
      fetch()
    } catch {
      toast.error('Failed to delete')
    }
  }

  const pages = Math.ceil(total / LIMIT)

  return (
    <AdminLayout>
      {selected && <Modal reg={selected} onClose={() => setSelected(null)} onUpdate={fetch} />}

      <div style={{ maxWidth: 1200 }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 1, background: '#5E6AD2' }} />
            <span style={{ color: '#5E6AD2', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Management
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.8rem', color: '#EDEDEF', letterSpacing: '-0.03em' }}>
            Registrations
          </h1>
          <p style={{ color: '#8B8B9A', fontSize: '0.875rem', marginTop: 4 }}>{total} total entries</p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#525260' }} />
            <input
              type="text"
              placeholder="Search by name, team, ID..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              style={{
                width: '100%', paddingLeft: 40, padding: '10px 14px 10px 40px',
                background: 'rgba(20,20,24,0.8)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10, color: '#EDEDEF',
                fontSize: '0.875rem', outline: 'none',
                fontFamily: "'DM Sans', sans-serif",
              }}
            />
          </div>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1) }}
            style={{
              background: 'rgba(20,20,24,0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10, color: '#8B8B9A',
              fontSize: '0.875rem', padding: '10px 14px',
              outline: 'none', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer',
            }}
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.filter(Boolean).map((s) => (
              <option key={s} value={s}>{s.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</option>
            ))}
          </select>
          <button
            onClick={fetch}
            style={{
              background: 'rgba(20,20,24,0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10, color: '#8B8B9A',
              padding: '10px 14px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: '0.875rem',
            }}
          >
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Table */}
        <div style={{
          background: 'rgba(20,20,24,0.6)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 16,
          overflow: 'hidden',
        }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', fontFamily: "'DM Sans', sans-serif" }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {['ID', 'Captain', 'Team', 'Event', 'Sport', 'Type', 'Status', 'Date', 'Actions'].map((h) => (
                    <th key={h} style={{
                      padding: '14px 16px', textAlign: 'left',
                      color: '#525260', fontSize: '0.72rem',
                      fontWeight: 600, textTransform: 'uppercase',
                      letterSpacing: '0.06em', whiteSpace: 'nowrap',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={9} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>Loading…</td></tr>
                ) : registrations.length === 0 ? (
                  <tr><td colSpan={9} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>No registrations found</td></tr>
                ) : registrations.map((reg, i) => (
                  <tr
                    key={reg._id}
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.03)',
                      transition: 'background 0.12s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px', color: '#5E6AD2', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
                      {reg.uniqueId}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#EDEDEF', whiteSpace: 'nowrap' }}>
                      {reg.captainName}
                      <div style={{ color: '#525260', fontSize: '0.75rem' }}>{reg.captainEmail}</div>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#8B8B9A', whiteSpace: 'nowrap' }}>{reg.teamName || '—'}</td>
                    <td style={{ padding: '12px 16px', color: '#8B8B9A', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {reg.event?.title || '—'}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#8B8B9A' }}>{reg.sport || '—'}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        background: reg.type === 'team' ? 'rgba(94,106,210,0.1)' : 'rgba(139,92,246,0.1)',
                        color: reg.type === 'team' ? '#7C87E0' : '#A78BFA',
                        borderRadius: 99, padding: '2px 8px',
                        fontSize: '0.7rem', fontWeight: 600,
                        textTransform: 'capitalize',
                      }}>{reg.type}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}><StatusBadge status={reg.status} /></td>
                    <td style={{ padding: '12px 16px', color: '#525260', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                      {format(new Date(reg.createdAt), 'MMM d, yyyy')}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={() => setSelected(reg)}
                          style={{
                            background: 'rgba(94,106,210,0.1)', border: '1px solid rgba(94,106,210,0.2)',
                            borderRadius: 8, padding: '6px 10px', cursor: 'pointer',
                            color: '#7C87E0', display: 'flex', alignItems: 'center', gap: 4,
                            fontSize: '0.78rem',
                          }}
                        >
                          <Eye size={13} /> Review
                        </button>
                        <button
                          onClick={() => handleDelete(reg._id)}
                          style={{
                            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)',
                            borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: '#EF4444',
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pages > 1 && (
            <div style={{
              padding: '16px 20px',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ color: '#525260', fontSize: '0.8rem' }}>
                Page {page} of {pages} · {total} results
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  style={{
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 8, padding: '6px 12px', cursor: page === 1 ? 'not-allowed' : 'pointer',
                    color: page === 1 ? '#525260' : '#8B8B9A', display: 'flex', alignItems: 'center', gap: 4,
                  }}
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <button
                  onClick={() => setPage(Math.min(pages, page + 1))}
                  disabled={page === pages}
                  style={{
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 8, padding: '6px 12px', cursor: page === pages ? 'not-allowed' : 'pointer',
                    color: page === pages ? '#525260' : '#8B8B9A', display: 'flex', alignItems: 'center', gap: 4,
                  }}
                >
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
