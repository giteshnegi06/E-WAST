import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MouseSpotlight from '@/components/layout/MouseSpotlight'
import GradientBlobs from '@/components/layout/GradientBlobs'
import ScrollToTop from '@/components/layout/ScrollToTop'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Sports from '@/pages/Sports'
import SportsFest from '@/pages/SportsFest'
import BloodDonor from '@/pages/BloodDonor'
import OurWork from '@/pages/OurWork'
import Contact from '@/pages/Contact'

// Admin pages
import AdminLogin from '@/pages/admin/AdminLogin'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminRegistrations from '@/pages/admin/AdminRegistrations'
import AdminBloodDonors from '@/pages/admin/AdminBloodDonors'
import AdminContacts from '@/pages/admin/AdminContacts'
import AdminEvents from '@/pages/admin/AdminEvents'
import AdminUsers from '@/pages/admin/AdminUsers'
import AdminPayments from '@/pages/admin/AdminPayments'

function AppRoutes() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  // Admin routes — no Navbar/Footer/blobs
  if (isAdmin) {
    return (
      <Routes location={location}>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/registrations" element={<AdminRegistrations />} />
        <Route path="/admin/blood-donors" element={<AdminBloodDonors />} />
        <Route path="/admin/contacts" element={<AdminContacts />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/payments" element={<AdminPayments />} />
      </Routes>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/sports/:slug" element={<SportsFest />} />
        <Route path="/blood-donor" element={<BloodDonor />} />
        <Route path="/our-work" element={<OurWork />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AdminAwareWrapper />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1a20',
            color: '#EDEDEF',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.875rem',
          },
          success: {
            iconTheme: { primary: '#22C55E', secondary: '#1a1a20' },
          },
          error: {
            iconTheme: { primary: '#EF4444', secondary: '#1a1a20' },
          },
        }}
      />
    </BrowserRouter>
  )
}

function AdminAwareWrapper() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  if (isAdmin) {
    return <AppRoutes />
  }

  return (
    <div className="relative min-h-screen noise-overlay">
      <GradientBlobs />
      <MouseSpotlight />
      <Navbar />
      <main className="relative z-10">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  )
}
