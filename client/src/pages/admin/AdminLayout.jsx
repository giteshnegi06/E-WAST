import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, CalendarDays, ClipboardList,
  Droplets, MessageSquare, CreditCard, LogOut, Menu, X,
  Shield, ChevronRight,
} from 'lucide-react'

const navItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/events', icon: CalendarDays, label: 'Events' },
  { path: '/admin/registrations', icon: ClipboardList, label: 'Registrations' },
  { path: '/admin/blood-donors', icon: Droplets, label: 'Blood Donors' },
  { path: '/admin/contacts', icon: MessageSquare, label: 'Contacts' },
  { path: '/admin/payments', icon: CreditCard, label: 'Payments' },
  { path: '/admin/users', icon: Users, label: 'Users' },
]

export default function AdminLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const user = JSON.parse(localStorage.getItem('admin_user') || '{}')

  const logout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    navigate('/admin/login')
  }

  const initials = user.name ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() : 'AD'

  const sidebarContent = (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, rgba(94,106,210,0.3), rgba(139,92,246,0.2))',
            border: '1px solid rgba(94,106,210,0.3)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={18} color="#5E6AD2" />
          </div>
          <div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#EDEDEF', fontSize: '0.95rem' }}>
              DJ Nation
            </div>
            <div style={{ color: '#525260', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Admin Panel
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {navItems.map(({ path, icon: Icon, label }) => {
          const active = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 10,
                textDecoration: 'none',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: active ? 600 : 500,
                fontSize: '0.875rem',
                color: active ? '#EDEDEF' : '#8B8B9A',
                background: active ? 'rgba(94,106,210,0.12)' : 'transparent',
                border: active ? '1px solid rgba(94,106,210,0.2)' : '1px solid transparent',
                transition: 'all 0.15s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.color = '#EDEDEF'
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#8B8B9A'
                }
              }}
            >
              <Icon size={17} color={active ? '#5E6AD2' : 'currentColor'} />
              {label}
              {active && <ChevronRight size={14} style={{ marginLeft: 'auto', color: '#5E6AD2' }} />}
            </Link>
          )
        })}
      </nav>

      {/* User + Logout */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 12px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 10,
          marginBottom: 8,
        }}>
          <div style={{
            width: 32, height: 32,
            background: 'linear-gradient(135deg, #5E6AD2, #7C87E0)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: '0.75rem',
            color: 'white',
            flexShrink: 0,
          }}>
            {initials}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ color: '#EDEDEF', fontSize: '0.8rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.name || 'Admin'}
            </div>
            <div style={{ color: '#525260', fontSize: '0.7rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.email || ''}
            </div>
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            width: '100%', padding: '10px 12px',
            background: 'transparent',
            border: '1px solid rgba(239,68,68,0.15)',
            borderRadius: 10,
            color: '#EF4444',
            fontSize: '0.875rem',
            fontFamily: "'DM Sans', sans-serif",
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(239,68,68,0.08)'
            e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = 'rgba(239,68,68,0.15)'
          }}
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#050506', display: 'flex' }}>
      {/* Desktop Sidebar */}
      <aside style={{
        width: 240,
        flexShrink: 0,
        background: 'rgba(12,12,15,0.95)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'none',
        position: 'fixed',
        top: 0, bottom: 0, left: 0,
        zIndex: 40,
        overflowY: 'auto',
      }} className="admin-sidebar">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 50,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside style={{
        position: 'fixed', top: 0, bottom: 0, left: 0,
        width: 260,
        background: 'rgba(12,12,15,0.98)',
        borderRight: '1px solid rgba(255,255,255,0.08)',
        zIndex: 60,
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        overflowY: 'auto',
      }}>
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }} className="admin-main">
        {/* Top bar */}
        <header style={{
          height: 60,
          background: 'rgba(12,12,15,0.9)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          gap: 12,
          position: 'sticky',
          top: 0,
          zIndex: 30,
        }}>
          <button
            onClick={() => setSidebarOpen(true)}
            className="admin-menu-btn"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#8B8B9A', display: 'none', padding: 4,
            }}
          >
            <Menu size={20} />
          </button>
          <div style={{ flex: 1 }} />
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '4px 12px',
            background: 'rgba(94,106,210,0.08)',
            border: '1px solid rgba(94,106,210,0.15)',
            borderRadius: 8,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 8px #22C55E' }} />
            <span style={{ color: '#8B8B9A', fontSize: '0.78rem', fontFamily: "'DM Sans', sans-serif" }}>Live</span>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '28px 28px', overflowX: 'hidden' }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .admin-sidebar { display: flex !important; flex-direction: column; }
          .admin-main { margin-left: 240px; }
          .admin-menu-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .admin-menu-btn { display: flex !important; }
        }
      `}</style>
    </div>
  )
}
