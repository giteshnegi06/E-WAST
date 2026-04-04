import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, Phone, AlertTriangle, Heart, Clock, Shield, UserPlus, ChevronDown } from 'lucide-react'
import PageWrapper from '@/components/ui/PageWrapper'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

const bloodGroups = ['All', 'A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-']

const cities = ['All Cities', 'Rampur Bhushar', 'Patbangla', 'Rampur', 'Milak', 'Shahabad', 'Suar']

// Mock donor data — masked in production (phone revealed only on request)
const donors = [
  { id: 1, name: 'M. Irfan', blood: 'O+', city: 'Rampur Bhushar', area: 'Patbangla Ward', lastDonated: '3 months ago', available: true, donations: 8 },
  { id: 2, name: 'Priya S.', blood: 'A+', city: 'Rampur Bhushar', area: 'Market Chowk', lastDonated: '2 months ago', available: true, donations: 5 },
  { id: 3, name: 'K. Reddy', blood: 'B+', city: 'Patbangla', area: 'Main Road', lastDonated: '6 months ago', available: true, donations: 12 },
  { id: 4, name: 'S. Begum', blood: 'AB+', city: 'Rampur Bhushar', area: 'Civil Lines', lastDonated: '1 month ago', available: false, donations: 3 },
  { id: 5, name: 'R. Kumar', blood: 'O-', city: 'Milak', area: 'Milak Bazar', lastDonated: '4 months ago', available: true, donations: 7 },
  { id: 6, name: 'A. Khan', blood: 'B-', city: 'Rampur Bhushar', area: 'Station Road', lastDonated: '5 months ago', available: true, donations: 4 },
  { id: 7, name: 'F. Siddiqui', blood: 'A-', city: 'Shahabad', area: 'Shahabad Colony', lastDonated: '2 months ago', available: true, donations: 9 },
  { id: 8, name: 'N. Sharma', blood: 'AB-', city: 'Rampur Bhushar', area: 'Housing Board', lastDonated: '1 year ago', available: true, donations: 2 },
]

const bloodFacts = [
  { icon: Heart, stat: '1 donation = 3 lives saved', desc: 'One unit of blood is separated into components' },
  { icon: Clock, stat: 'Every 2 seconds', desc: 'Someone in India needs blood' },
  { icon: Shield, stat: 'Safe & regulated', desc: 'Strictly screened under NACO guidelines' },
]

export default function BloodDonor() {
  const [selectedGroup, setSelectedGroup] = useState('All')
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [search, setSearch] = useState('')
  const [showRegForm, setShowRegForm] = useState(false)
  const [emergency, setEmergency] = useState(false)

  const filtered = donors.filter((d) => {
    const matchGroup = selectedGroup === 'All' || d.blood === selectedGroup
    const matchCity = selectedCity === 'All Cities' || d.city === selectedCity
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.area.toLowerCase().includes(search.toLowerCase())
    return matchGroup && matchCity && matchSearch
  })

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(220,38,38,0.12) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label mb-4 inline-block" style={{ '--accent': '#EF4444' }}>
              Blood Donor Network
            </span>
            <h1
              className="mb-5"
              style={{
                fontFamily: 'Outfit', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                letterSpacing: '-0.04em', lineHeight: 1.05,
                background: 'linear-gradient(135deg, #EDEDEF 0%, #EF4444 60%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}
            >
              Every drop<br />matters.
            </h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              Search our verified donor network. Filter by blood group and city.
              Emergency requests get priority response within minutes.
            </p>
          </motion.div>

          {/* Emergency Banner */}
          <motion.div
            className="max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-red-500/25 p-5"
              style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.1) 0%, rgba(5,5,6,0.9) 100%)' }}
            >
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-500/15 border border-red-500/20 flex-shrink-0">
                  <AlertTriangle size={22} className="text-red-400 animate-pulse" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-display font-700 text-text-primary" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                    Emergency Request?
                  </p>
                  <p className="text-sm text-text-secondary">
                    Call our 24/7 blood emergency helpline for immediate donor match
                  </p>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <a href="tel:+918008001234" className="btn-blood text-sm px-4 py-2 text-center whitespace-nowrap">
                    📞 Emergency: 8008-001-234
                  </a>
                  <button
                    onClick={() => setEmergency(!emergency)}
                    className="text-xs text-red-400 text-center hover:text-red-300 transition-colors"
                  >
                    {emergency ? 'Hide' : 'Post Emergency Request'}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {emergency && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden mt-4 pt-4 border-t border-red-500/15"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input className="input-glass" placeholder="Patient name" />
                      <select className="input-glass" defaultValue="">
                        <option value="" disabled>Blood group needed</option>
                        {bloodGroups.slice(1).map((g) => <option key={g}>{g}</option>)}
                      </select>
                      <input className="input-glass" placeholder="Hospital / City" />
                    </div>
                    <Button variant="blood" className="mt-3 w-full sm:w-auto">
                      🆘 Post Emergency Request
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-16 z-20 py-4 border-b border-border-soft" style={{ background: 'rgba(5,5,6,0.9)', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 text-text-tertiary" />
            <input
              className="input-glass md:pl-8  w-full"
              placeholder="Search by area, name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {bloodGroups.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGroup(g)}
                className={`flex-shrink-0 px-3 py-2 rounded-xl border text-sm font-600 transition-all ${
                  selectedGroup === g
                    ? 'bg-red-500/15 border-red-500/30 text-red-400'
                    : 'border-border-soft text-text-secondary hover:border-border-medium hover:text-text-primary'
                }`}
                style={{ fontFamily: 'Outfit', fontWeight: 600 }}
              >
                {g}
              </button>
            ))}
          </div>
          <select
            className="input-glass sm:w-44"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </section>

      {/* Results */}
      <section className="page-section pt-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-text-tertiary">
              Showing <span className="text-text-primary font-600">{filtered.length}</span> donors
              {selectedGroup !== 'All' && <> · Blood Group <span className="text-red-400 font-600">{selectedGroup}</span></>}
              {selectedCity !== 'All Cities' && <> · <span className="text-text-secondary">{selectedCity}</span></>}
            </p>
            <Button
              variant="blood"
              size="sm"
              icon={UserPlus}
              onClick={() => setShowRegForm(!showRegForm)}
            >
              Register as Donor
            </Button>
          </div>

          {/* Blood Facts Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {bloodFacts.map((fact, i) => (
              <motion.div
                key={fact.stat}
                className="glass-card p-4 flex items-center gap-4"
                style={{ borderColor: 'rgba(220,38,38,0.1)' }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-500/10 border border-red-500/15 flex-shrink-0">
                  <fact.icon size={18} className="text-red-400" />
                </div>
                <div>
                  <div className="font-display font-700 text-text-primary text-sm" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                    {fact.stat}
                  </div>
                  <div className="text-xs text-text-secondary mt-0.5">{fact.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Donor Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedGroup}-${selectedCity}-${search}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filtered.map((donor, i) => (
                <motion.div
                  key={donor.id}
                  className="glass-card p-5 flex flex-col gap-3"
                  style={{ borderColor: donor.available ? 'rgba(220,38,38,0.12)' : 'rgba(255,255,255,0.04)' }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="blood-group-badge">{donor.blood}</div>
                    <span className={`badge ${donor.available ? 'badge-success' : 'text-text-tertiary bg-white/[0.03] border-white/[0.06]'}`}>
                      {donor.available ? '● Available' : '○ Resting'}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-text-primary font-display font-600" style={{ fontFamily: 'Outfit', fontWeight: 600 }}>
                      {donor.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-text-secondary mt-1">
                      <MapPin size={11} className="text-text-tertiary" />
                      {donor.area}, {donor.city}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-border-soft">
                    <span className="text-text-tertiary">Last donated: <span className="text-text-secondary">{donor.lastDonated}</span></span>
                    <span className="font-mono text-text-tertiary">{donor.donations}× donor</span>
                  </div>

                  {donor.available && (
                    <button className="w-full py-2 rounded-xl border border-red-500/20 bg-red-500/8 text-red-400 text-xs font-600 hover:bg-red-500/15 transition-colors flex items-center justify-center gap-2">
                      <Phone size={12} /> Request Contact
                    </button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-24 flex flex-col items-center gap-4">
              <div className="text-5xl">🩸</div>
              <p className="text-text-secondary">No donors found with these filters.</p>
              <Button variant="blood" onClick={() => { setSelectedGroup('All'); setSelectedCity('All Cities'); setSearch('') }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Register as Donor CTA */}
      <section id="register" className="page-section">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            className="glass-card p-8 md:p-12"
            style={{ borderColor: 'rgba(220,38,38,0.15)', background: 'rgba(220,38,38,0.04)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-8">
              <span className="text-4xl block mb-4">🩸</span>
              <h2 className="text-2xl text-text-primary mb-3" style={{ fontFamily: 'Outfit', fontWeight: 800, letterSpacing: '-0.03em' }}>
                Become a Registered Donor
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed">
                Join 1,200+ verified donors. Your details are protected — only shared with verified requests.
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>FULL NAME</label>
                  <input className="input-glass" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>PHONE NUMBER</label>
                  <input className="input-glass" placeholder="+91 ..." type="tel" />
                </div>
                <div>
                  <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>BLOOD GROUP</label>
                  <select className="input-glass" defaultValue="">
                    <option value="" disabled>Select blood group</option>
                    {bloodGroups.slice(1).map((g) => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>CITY</label>
                  <select className="input-glass" defaultValue="">
                    <option value="" disabled>Select city</option>
                    {cities.slice(1).map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>AREA / LOCALITY</label>
                <input className="input-glass" placeholder="e.g., Patbangla Ward, Market Chowk" />
              </div>
              <div className="flex items-start gap-3">
                <input type="checkbox" id="consent" className="mt-1 accent-red-500" />
                <label htmlFor="consent" className="text-xs text-text-secondary leading-relaxed">
                  I consent to share my contact details with verified blood recipients in emergencies.
                  DJ Nation will not share my data with third parties.
                </label>
              </div>
              <Button variant="blood" size="lg" fullWidth>
                🩸 Register as Blood Donor
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  )
}
