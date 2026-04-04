import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { Search, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAdminAuth } from './useAdminAuth'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function StatusBadge({ status }) {
  const map = {
    created: { bg: 'rgba(255,255,255,0.05)', color: '#8B8B9A', border: 'rgba(255,255,255,0.1)' },
    paid: { bg: 'rgba(34,197,94,0.1)', color: '#22C55E', border: 'rgba(34,197,94,0.25)' },
    failed: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444', border: 'rgba(239,68,68,0.25)' },
    refunded: { bg: 'rgba(245,158,11,0.1)', color: '#F59E0B', border: 'rgba(245,158,11,0.25)' },
  }
  const s = map[status] || map.created
  return (
    <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, borderRadius: 99, padding: '3px 10px', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
      {status}
    </span>
  )
}

export default function AdminPayments() {
  useAdminAuth()
  const [payments, setPayments] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const LIMIT = 15

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('admin_token')
      const params = { page, limit: LIMIT }
      if (search) params.search = search
      if (statusFilter) params.status = statusFilter
      const { data } = await axios.get(`${API}/admin/payments`, { params, headers: { Authorization: `Bearer ${token}` } })
      setPayments(data.data)
      setTotal(data.total)
    } catch {
      toast.error('Failed to load payments')
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter])

  useEffect(() => { fetch() }, [fetch])

  const totalRevenue = payments.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amount, 0)
  const pages = Math.ceil(total / LIMIT)

  return (
    <AdminLayout>
      <div style={{ maxWidth: 1200 }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 1, background: '#22C55E' }} />
            <span style={{ color: '#22C55E', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Finance
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.8rem', color: '#EDEDEF', letterSpacing: '-0.03em' }}>
            Payments
          </h1>
          <p style={{ color: '#8B8B9A', fontSize: '0.875rem', marginTop: 4 }}>{total} transactions</p>
        </div>

        {/* Revenue quick stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'On this page', value: `₹${(totalRevenue / 100).toLocaleString()}`, color: '#22C55E' },
            { label: 'Total shown', value: total, color: '#5E6AD2' },
            { label: 'Total paid', value: payments.filter((p) => p.status === 'paid').length, color: '#22C55E' },
            { label: 'Failed', value: payments.filter((p) => p.status === 'failed').length, color: '#EF4444' },
          ].map((s) => (
            <div key={s.label} style={{ background: 'rgba(20,20,24,0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '16px 20px' }}>
              <div style={{ color: '#525260', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.5rem', color: s.color, letterSpacing: '-0.03em' }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#525260' }} />
            <input type="text" placeholder="Search by order ID..."
              value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              style={{ width: '100%', paddingLeft: 40, padding: '10px 14px 10px 40px', background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
          </div>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}
            style={{ background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#8B8B9A', fontSize: '0.875rem', padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' }}>
            <option value="">All Statuses</option>
            {['created', 'paid', 'failed', 'refunded'].map((s) => <option key={s} value={s}>{s}</option>)}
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
                  {['Order ID', 'User', 'Event', 'Amount', 'Status', 'Paid At', 'Payment ID'].map((h) => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#525260', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap', fontFamily: "'JetBrains Mono', monospace" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>Loading…</td></tr>
                ) : payments.length === 0 ? (
                  <tr><td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>No payments found</td></tr>
                ) : payments.map((p) => (
                  <tr key={p._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.12s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 16px', color: '#5E6AD2', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
                      {p.razorpayOrderId?.slice(0, 20)}…
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#EDEDEF', fontWeight: 500, fontSize: '0.85rem' }}>{p.user?.name || '—'}</div>
                      <div style={{ color: '#525260', fontSize: '0.75rem' }}>{p.user?.email || ''}</div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#8B8B9A', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {p.event?.title || '—'}
                    </td>
                    <td style={{ padding: '14px 16px', fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: p.status === 'paid' ? '#22C55E' : '#EDEDEF', whiteSpace: 'nowrap' }}>
                      ₹{(p.amount / 100).toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 16px' }}><StatusBadge status={p.status} /></td>
                    <td style={{ padding: '14px 16px', color: '#525260', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                      {p.paidAt ? format(new Date(p.paidAt), 'MMM d, yyyy HH:mm') : '—'}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#525260', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
                      {p.razorpayPaymentId ? `${p.razorpayPaymentId.slice(0, 16)}…` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 && (
            <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#525260', fontSize: '0.8rem' }}>Page {page} of {pages} · {total} transactions</span>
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
