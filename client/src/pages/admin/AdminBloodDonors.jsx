import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { Search, RefreshCw, Trash2, CheckCircle, XCircle, ChevronLeft, ChevronRight, Plus, Edit2 } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAdminAuth } from './useAdminAuth'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

function DonorRow({ donor, onUpdate, onDelete }) {
  const [verifying, setVerifying] = useState(false)

  const toggleVerify = async () => {
    setVerifying(true)
    try {
      const token = localStorage.getItem('admin_token')
      await axios.patch(`${API}/admin/blood/${donor._id}`, { isVerified: !donor.isVerified }, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success(donor.isVerified ? 'Verification removed' : 'Donor verified!')
      onUpdate()
    } catch {
      toast.error('Failed to update')
    } finally {
      setVerifying(false)
    }
  }

  const toggleActive = async () => {
    try {
      const token = localStorage.getItem('admin_token')
      await axios.patch(`${API}/admin/blood/${donor._id}`, { isActive: !donor.isActive }, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success(donor.isActive ? 'Donor deactivated' : 'Donor activated')
      onUpdate()
    } catch {
      toast.error('Failed to update')
    }
  }

  return (
    <tr
      style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.12s ease' }}
      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
    >
      <td style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(220,38,38,0.08))',
            border: '1px solid rgba(239,68,68,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Outfit', sans-serif", fontWeight: 800,
            fontSize: '0.75rem', color: '#EF4444',
          }}>
            {donor.bloodGroup}
          </div>
          <div>
            <div style={{ color: '#EDEDEF', fontSize: '0.875rem', fontWeight: 500 }}>{donor.name}</div>
            <div style={{ color: '#525260', fontSize: '0.75rem' }}>{donor.email || '—'}</div>
          </div>
        </div>
      </td>
      <td style={{ padding: '14px 16px', color: '#8B8B9A', fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem' }}>
        {donor.phone}
      </td>
      <td style={{ padding: '14px 16px', color: '#8B8B9A', fontSize: '0.85rem' }}>{donor.city}</td>
      <td style={{ padding: '14px 16px', color: '#8B8B9A', fontSize: '0.85rem' }}>
        {donor.lastDonated ? format(new Date(donor.lastDonated), 'MMM yyyy') : 'Never'}
      </td>
      <td style={{ padding: '14px 16px' }}>
        {donor.isAvailable ? (
          <span style={{ color: '#22C55E', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 99, padding: '2px 10px', fontSize: '0.7rem', fontWeight: 700 }}>
            Available
          </span>
        ) : (
          <span style={{ color: '#8B8B9A', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 99, padding: '2px 10px', fontSize: '0.7rem', fontWeight: 700 }}>
            Unavailable
          </span>
        )}
      </td>
      <td style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {donor.isVerified ? (
            <span style={{ color: '#22C55E', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 99, padding: '2px 10px', fontSize: '0.7rem', fontWeight: 700 }}>
              ✓ Verified
            </span>
          ) : (
            <span style={{ color: '#F59E0B', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 99, padding: '2px 10px', fontSize: '0.7rem', fontWeight: 700 }}>
              Pending
            </span>
          )}
        </div>
      </td>
      <td style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            onClick={toggleVerify}
            disabled={verifying}
            style={{
              background: donor.isVerified ? 'rgba(239,68,68,0.08)' : 'rgba(34,197,94,0.08)',
              border: `1px solid ${donor.isVerified ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)'}`,
              borderRadius: 8, padding: '5px 10px', cursor: 'pointer',
              color: donor.isVerified ? '#EF4444' : '#22C55E',
              fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap',
            }}
          >
            {donor.isVerified ? 'Unverify' : 'Verify'}
          </button>
          <button
            onClick={toggleActive}
            style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 8, padding: '5px 10px', cursor: 'pointer',
              color: '#8B8B9A', fontSize: '0.75rem', fontWeight: 600,
            }}
          >
            {donor.isActive ? 'Deactivate' : 'Activate'}
          </button>
          <button
            onClick={() => onDelete(donor._id)}
            style={{
              background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.12)',
              borderRadius: 8, padding: '5px 8px', cursor: 'pointer', color: '#EF4444',
            }}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  )
}

export default function AdminBloodDonors() {
  useAdminAuth()
  const [donors, setDonors] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [page, setPage] = useState(1)
  const LIMIT = 15

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('admin_token')
      const params = { page, limit: LIMIT }
      if (search) params.search = search
      if (bloodGroup) params.bloodGroup = bloodGroup
      const { data } = await axios.get(`${API}/admin/blood`, {
        params, headers: { Authorization: `Bearer ${token}` },
      })
      setDonors(data.data)
      setTotal(data.total)
    } catch {
      toast.error('Failed to load donors')
    } finally {
      setLoading(false)
    }
  }, [page, search, bloodGroup])

  useEffect(() => { fetch() }, [fetch])

  const handleDelete = async (id) => {
    if (!confirm('Remove this donor? This cannot be undone.')) return
    try {
      const token = localStorage.getItem('admin_token')
      await axios.delete(`${API}/admin/blood/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      toast.success('Donor removed')
      fetch()
    } catch {
      toast.error('Failed to delete')
    }
  }

  const pages = Math.ceil(total / LIMIT)

  return (
    <AdminLayout>
      <div style={{ maxWidth: 1200 }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 1, background: '#EF4444' }} />
            <span style={{ color: '#EF4444', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Blood Bank
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.8rem', color: '#EDEDEF', letterSpacing: '-0.03em' }}>
            Blood Donors
          </h1>
          <p style={{ color: '#8B8B9A', fontSize: '0.875rem', marginTop: 4 }}>{total} registered donors</p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#525260' }} />
            <input
              type="text" placeholder="Search by name, phone, city..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              style={{
                width: '100%', paddingLeft: 40, padding: '10px 14px 10px 40px',
                background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10, color: '#EDEDEF', fontSize: '0.875rem',
                outline: 'none', fontFamily: "'DM Sans', sans-serif",
              }}
            />
          </div>
          <select
            value={bloodGroup}
            onChange={(e) => { setBloodGroup(e.target.value); setPage(1) }}
            style={{
              background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10, color: '#8B8B9A', fontSize: '0.875rem',
              padding: '10px 14px', outline: 'none', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer',
            }}
          >
            <option value="">All Blood Groups</option>
            {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <button
            onClick={fetch}
            style={{
              background: 'rgba(20,20,24,0.8)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10, color: '#8B8B9A', padding: '10px 14px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.875rem',
            }}
          >
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Table */}
        <div style={{ background: 'rgba(20,20,24,0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', fontFamily: "'DM Sans', sans-serif" }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {['Donor', 'Phone', 'City', 'Last Donated', 'Availability', 'Verification', 'Actions'].map((h) => (
                    <th key={h} style={{
                      padding: '14px 16px', textAlign: 'left',
                      color: '#525260', fontSize: '0.72rem', fontWeight: 600,
                      textTransform: 'uppercase', letterSpacing: '0.06em',
                      fontFamily: "'JetBrains Mono', monospace", whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>Loading…</td></tr>
                ) : donors.length === 0 ? (
                  <tr><td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: '#525260' }}>No donors found</td></tr>
                ) : donors.map((d) => (
                  <DonorRow key={d._id} donor={d} onUpdate={fetch} onDelete={handleDelete} />
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 && (
            <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#525260', fontSize: '0.8rem' }}>Page {page} of {pages} · {total} donors</span>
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
