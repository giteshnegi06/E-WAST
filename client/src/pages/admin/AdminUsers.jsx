import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { Search, RefreshCw, Trash2, ChevronLeft, ChevronRight, Shield, ShieldOff } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAdminAuth } from './useAdminAuth'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const ROLES = ['user', 'volunteer', 'admin']

export default function AdminUsers() {
  useAdminAuth()
  const [users, setUsers] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [page, setPage] = useState(1)
  const currentUser = JSON.parse(localStorage.getItem('admin_user') || '{}')
  const LIMIT = 15

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('admin_token')
      const params = { page, limit: LIMIT }
      if (search) params.search = search
      if (roleFilter) params.role = roleFilter
      const { data } = await axios.get(`${API}/admin/users`, { params, headers: { Authorization: `Bearer ${token}` } })
      setUsers(data.data)
      setTotal(data.total)
    } catch {
      toast.error('Failed to load users')
    } finally {
      setLoading(false)
    }
  }, [page, search, roleFilter])

  useEffect(() => { fetch() }, [fetch])

  const updateUser = async (id, payload) => {
    try {
      const token = localStorage.getItem('admin_token')
      await axios.patch(`${API}/admin/users/${id}`, payload, { headers: { Authorization: `Bearer ${token}` } })
      toast.success('User updated')
      fetch()
    } catch {
      toast.error('Failed to update')
    }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete user "${name}"? This cannot be undone.`)) return
    try {
      const token = localStorage.getItem('admin_token')
      await axios.delete(`${API}/admin/users/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      toast.success('User deleted')
      fetch()
    } catch {
      toast.error('Failed to delete')
    }
  }

  const pages = Math.ceil(total / LIMIT)

  const roleColors = {
    admin: { bg: 'rgba(94,106,210,0.12)', color: '#7C87E0', border: 'rgba(94,106,210,0.25)' },
    volunteer: { bg: 'rgba(34,197,94,0.1)', color: '#22C55E', border: 'rgba(34,197,94,0.25)' },
    user: { bg: 'rgba(255,255,255,0.05)', color: '#8B8B9A', border: 'rgba(255,255,255,0.1)' },
  }

  return (
    <AdminLayout>
      <div style={{ maxWidth: 1200 }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 1, background: '#5E6AD2' }} />
            <span style={{ color: '#5E6AD2', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Access Control
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.8rem', color: '#EDEDEF', letterSpacing: '-0.03em' }}>
            Users
          </h1>
          <p style={{ color: '#8B8B9A', fontSize: '0.875rem', marginTop: 4 }}>{total} registered users</p>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#525260' }} />
            <input type="text" placeholder="Search by name or email..."
              value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              style={{ width: '100%', paddingLeft: 40, padding: '10px 14px 10px 40px', background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
          </div>
          <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setPage(1) }}
            style={{ background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#8B8B9A', fontSize: '0.875rem', padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' }}>
            <option value="">All Roles</option>
            {ROLES.map((r) => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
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
                  {['User', 'Phone', 'Role', 'Status', 'Joined', 'Actions'].map((h) => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#525260', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap', fontFamily: "'JetBrains Mono', monospace" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>Loading…</td></tr>
                ) : users.length === 0 ? (
                  <tr><td colSpan={6} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>No users found</td></tr>
                ) : users.map((u) => (
                  <tr key={u._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.12s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                          background: 'linear-gradient(135deg, rgba(94,106,210,0.2), rgba(139,92,246,0.1))',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.85rem', color: '#7C87E0',
                        }}>
                          {u.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <div style={{ color: '#EDEDEF', fontWeight: 500 }}>{u.name}</div>
                          <div style={{ color: '#525260', fontSize: '0.75rem' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#8B8B9A', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem' }}>
                      {u.phone}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <select
                        value={u.role}
                        onChange={(e) => updateUser(u._id, { role: e.target.value })}
                        disabled={u._id === currentUser._id}
                        style={{
                          ...roleColors[u.role],
                          borderRadius: 99, padding: '3px 10px',
                          fontSize: '0.72rem', fontWeight: 700,
                          fontFamily: "'JetBrains Mono', monospace",
                          textTransform: 'uppercase', cursor: 'pointer',
                          outline: 'none',
                        }}
                      >
                        {ROLES.map((r) => <option key={r} value={r} style={{ background: '#141418', color: '#EDEDEF', fontFamily: "'DM Sans',sans-serif", textTransform: 'none' }}>{r}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      {u.isActive ? (
                        <span style={{ color: '#22C55E', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 99, padding: '2px 10px', fontSize: '0.7rem', fontWeight: 700 }}>Active</span>
                      ) : (
                        <span style={{ color: '#EF4444', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 99, padding: '2px 10px', fontSize: '0.7rem', fontWeight: 700 }}>Suspended</span>
                      )}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#525260', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                      {format(new Date(u.createdAt), 'MMM d, yyyy')}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {u._id !== currentUser._id && (
                          <>
                            <button
                              onClick={() => updateUser(u._id, { isActive: !u.isActive })}
                              style={{
                                background: u.isActive ? 'rgba(245,158,11,0.08)' : 'rgba(34,197,94,0.08)',
                                border: `1px solid ${u.isActive ? 'rgba(245,158,11,0.2)' : 'rgba(34,197,94,0.2)'}`,
                                borderRadius: 8, padding: '6px 10px', cursor: 'pointer',
                                color: u.isActive ? '#F59E0B' : '#22C55E',
                                fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap',
                              }}
                            >
                              {u.isActive ? 'Suspend' : 'Activate'}
                            </button>
                            <button onClick={() => handleDelete(u._id, u.name)} style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.12)', borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: '#EF4444' }}>
                              <Trash2 size={13} />
                            </button>
                          </>
                        )}
                        {u._id === currentUser._id && (
                          <span style={{ color: '#525260', fontSize: '0.75rem', padding: '6px 0' }}>You</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 && (
            <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#525260', fontSize: '0.8rem' }}>Page {page} of {pages} · {total} users</span>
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
