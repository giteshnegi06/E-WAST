import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Users, CalendarDays, ClipboardList, Droplets,
  MessageSquare, CreditCard, Clock, TrendingUp,
  AlertCircle, CheckCircle, ArrowUpRight,
} from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAdminAuth, getAuthHeaders } from './useAdminAuth'
import { format } from 'date-fns'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function KpiCard({ icon: Icon, label, value, subtext, color = '#5E6AD2', urgent }) {
  return (
    <div style={{
      background: 'rgba(20,20,24,0.6)',
      border: `1px solid ${urgent ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.06)'}`,
      borderRadius: 16,
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      position: 'relative',
      overflow: 'hidden',
      transition: 'border-color 0.2s ease, transform 0.2s ease',
      cursor: 'default',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)'
      e.currentTarget.style.borderColor = `rgba(${color === '#5E6AD2' ? '94,106,210' : color === '#22C55E' ? '34,197,94' : color === '#EF4444' ? '239,68,68' : '245,158,11'},0.3)`
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.borderColor = urgent ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.06)'
    }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{
          width: 44, height: 44,
          background: `rgba(${color === '#5E6AD2' ? '94,106,210' : color === '#22C55E' ? '34,197,94' : color === '#EF4444' ? '239,68,68' : '245,158,11'},0.12)`,
          border: `1px solid rgba(${color === '#5E6AD2' ? '94,106,210' : color === '#22C55E' ? '34,197,94' : color === '#EF4444' ? '239,68,68' : '245,158,11'},0.2)`,
          borderRadius: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={20} color={color} />
        </div>
        {urgent && (
          <span style={{
            background: 'rgba(245,158,11,0.12)',
            border: '1px solid rgba(245,158,11,0.25)',
            color: '#F59E0B',
            fontSize: '0.65rem',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: 99,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            fontFamily: "'JetBrains Mono', monospace",
          }}>Action needed</span>
        )}
      </div>
      <div>
        <div style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: '2rem',
          color: '#EDEDEF',
          letterSpacing: '-0.03em',
          lineHeight: 1,
          marginBottom: 4,
        }}>{value}</div>
        <div style={{ color: '#8B8B9A', fontSize: '0.85rem', fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
        {subtext && <div style={{ color: '#525260', fontSize: '0.75rem', marginTop: 2 }}>{subtext}</div>}
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const map = {
    pending_payment: { label: 'Pending Payment', bg: 'rgba(245,158,11,0.12)', color: '#F59E0B', border: 'rgba(245,158,11,0.2)' },
    pending_approval: { label: 'Pending Review', bg: 'rgba(94,106,210,0.12)', color: '#7C87E0', border: 'rgba(94,106,210,0.2)' },
    approved: { label: 'Approved', bg: 'rgba(34,197,94,0.1)', color: '#22C55E', border: 'rgba(34,197,94,0.2)' },
    rejected: { label: 'Rejected', bg: 'rgba(239,68,68,0.1)', color: '#EF4444', border: 'rgba(239,68,68,0.2)' },
    cancelled: { label: 'Cancelled', bg: 'rgba(82,82,96,0.15)', color: '#525260', border: 'rgba(82,82,96,0.2)' },
    new: { label: 'New', bg: 'rgba(94,106,210,0.12)', color: '#7C87E0', border: 'rgba(94,106,210,0.2)' },
    read: { label: 'Read', bg: 'rgba(255,255,255,0.05)', color: '#8B8B9A', border: 'rgba(255,255,255,0.1)' },
    replied: { label: 'Replied', bg: 'rgba(34,197,94,0.1)', color: '#22C55E', border: 'rgba(34,197,94,0.2)' },
  }
  const style = map[status] || map.new
  return (
    <span style={{
      background: style.bg, color: style.color,
      border: `1px solid ${style.border}`,
      borderRadius: 99, padding: '3px 10px',
      fontSize: '0.7rem', fontWeight: 600,
      letterSpacing: '0.04em', textTransform: 'uppercase',
      fontFamily: "'JetBrains Mono', monospace",
    }}>{style.label}</span>
  )
}

export default function AdminDashboard() {
  const { getToken } = useAdminAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) return
    axios.get(`${API}/admin/dashboard`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => setData(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <AdminLayout>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '3px solid rgba(94,106,210,0.2)',
            borderTopColor: '#5E6AD2',
            animation: 'spin 0.8s linear infinite',
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </AdminLayout>
    )
  }

  const kpis = data?.kpis || {}

  return (
    <AdminLayout>
      <div style={{ maxWidth: 1200 }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 1, background: '#5E6AD2' }} />
            <span style={{ color: '#5E6AD2', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Overview
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '2rem', color: '#EDEDEF', letterSpacing: '-0.03em', marginBottom: 4 }}>
            Dashboard
          </h1>
          <p style={{ color: '#8B8B9A', fontSize: '0.875rem' }}>
            {format(new Date(), "EEEE, MMMM d yyyy")} · All systems operational
          </p>
        </div>

        {/* KPI Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 32 }}>
          <KpiCard icon={ClipboardList} label="Total Registrations" value={kpis.totalRegistrations ?? '—'} color="#5E6AD2" />
          <KpiCard icon={CreditCard} label="Total Revenue" value={kpis.totalRevenue != null ? `₹${kpis.totalRevenue.toLocaleString()}` : '—'} color="#22C55E" subtext="Confirmed payments" />
          <KpiCard icon={Droplets} label="Blood Donors" value={kpis.totalDonors ?? '—'} color="#EF4444" />
          <KpiCard icon={CalendarDays} label="Total Events" value={kpis.totalEvents ?? '—'} color="#5E6AD2" />
          <KpiCard icon={Users} label="Registered Users" value={kpis.totalUsers ?? '—'} color="#8B5CF6" />
          <KpiCard icon={ClipboardList} label="Pending Approval" value={kpis.pendingRegistrations ?? '—'} color="#F59E0B" urgent={kpis.pendingRegistrations > 0} />
          <KpiCard icon={MessageSquare} label="New Messages" value={kpis.newContacts ?? '—'} color="#F59E0B" urgent={kpis.newContacts > 0} />
          <KpiCard icon={MessageSquare} label="All Contacts" value={kpis.totalContacts ?? '—'} color="#5E6AD2" />
        </div>

        {/* Recent sections */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Recent Registrations */}
          <div style={{
            background: 'rgba(20,20,24,0.6)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 16,
            overflow: 'hidden',
          }}>
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ClipboardList size={16} color="#5E6AD2" />
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, color: '#EDEDEF', fontSize: '0.9rem' }}>
                  Recent Registrations
                </span>
              </div>
              <a href="/admin/registrations" style={{ color: '#5E6AD2', fontSize: '0.78rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                View all <ArrowUpRight size={12} />
              </a>
            </div>
            <div style={{ padding: '8px 0' }}>
              {(data?.recentRegistrations || []).length === 0 ? (
                <div style={{ padding: '32px 24px', textAlign: 'center', color: '#525260', fontSize: '0.85rem' }}>
                  No registrations yet
                </div>
              ) : (
                data.recentRegistrations.map((reg) => (
                  <div key={reg._id} style={{
                    padding: '12px 24px',
                    borderBottom: '1px solid rgba(255,255,255,0.03)',
                    display: 'flex', alignItems: 'center', gap: 12,
                  }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ color: '#EDEDEF', fontSize: '0.85rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {reg.captainName}
                      </div>
                      <div style={{ color: '#525260', fontSize: '0.75rem' }}>
                        {reg.event?.title || 'Unknown Event'}
                      </div>
                    </div>
                    <StatusBadge status={reg.status} />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Contacts */}
          <div style={{
            background: 'rgba(20,20,24,0.6)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 16,
            overflow: 'hidden',
          }}>
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MessageSquare size={16} color="#5E6AD2" />
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, color: '#EDEDEF', fontSize: '0.9rem' }}>
                  Recent Messages
                </span>
              </div>
              <a href="/admin/contacts" style={{ color: '#5E6AD2', fontSize: '0.78rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                View all <ArrowUpRight size={12} />
              </a>
            </div>
            <div style={{ padding: '8px 0' }}>
              {(data?.recentContacts || []).length === 0 ? (
                <div style={{ padding: '32px 24px', textAlign: 'center', color: '#525260', fontSize: '0.85rem' }}>
                  No messages yet
                </div>
              ) : (
                data.recentContacts.map((c) => (
                  <div key={c._id} style={{
                    padding: '14px 24px',
                    borderBottom: '1px solid rgba(255,255,255,0.03)',
                    display: 'flex', alignItems: 'center', gap: 12,
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: 'rgba(94,106,210,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Outfit', sans-serif", fontWeight: 700,
                      fontSize: '0.8rem', color: '#7C87E0', flexShrink: 0,
                    }}>
                      {c.name?.[0]?.toUpperCase()}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ color: '#EDEDEF', fontSize: '0.85rem', fontWeight: 500 }}>{c.name}</div>
                      <div style={{ color: '#525260', fontSize: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {c.reason} · {c.message?.slice(0, 40)}...
                      </div>
                    </div>
                    <StatusBadge status={c.status} />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
