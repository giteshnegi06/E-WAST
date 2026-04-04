import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Trophy, Users, ArrowRight, Filter } from 'lucide-react'
import PageWrapper from '@/components/ui/PageWrapper'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'

const categories = ['All', 'Volleyball', 'Cricket', 'Kabaddi', 'Athletics', 'Basketball']

const allEvents = [
  {
    id: 'volleyball-2025',
    category: 'Volleyball',
    title: 'Volleyball League 2025',
    description: 'Indoor 6-a-side championship across Men\'s & Women\'s categories. Round-robin group stage + knockout finals at YMCA Indoor Hall.',
    date: 'Sep 1 – Sep 15, 2025',
    deadline: 'Aug 25, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹350/player',
    teamFee: '₹2,800/team',
    type: 'Team (6+2)',
    maxTeams: 16,
    prizePool: '₹20,000',
    status: 'open',
    emoji: '🏐',
    gradient: 'from-cyan-600/20 to-sky-600/10',
    borderColor: 'rgba(6,182,212,0.25)',
    tagColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    id: 'dawn-t20-2025',
    category: 'Cricket',
    title: 'Dawn T20 Championship',
    description: 'Fast-paced T20 format cricket league. Round-robin group stage followed by knockout finals. Professional umpiring and scoreboard.',
    date: 'Apr 20 – May 5, 2025',
    deadline: 'Apr 15, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹800/player',
    teamFee: '₹8,000/team',
    type: 'Team (11-a-side)',
    maxTeams: 16,
    prizePool: '₹75,000',
    status: 'open',
    emoji: '🏏',
    gradient: 'from-emerald-600/20 to-green-600/10',
    borderColor: 'rgba(16,185,129,0.25)',
    tagColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 'justice-kabaddi-league',
    category: 'Kabaddi',
    title: 'Justice Kabaddi League',
    description: 'Traditional and Pro-Kabaddi format. Teams of 7+3 substitutes. Two age categories: Under-21 and Open.',
    date: 'Jun 1 – Jun 20, 2025',
    deadline: 'May 25, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹400/player',
    teamFee: '₹4,000/team',
    type: 'Team (7+3)',
    maxTeams: 24,
    prizePool: '₹30,000',
    status: 'upcoming',
    emoji: '🤼',
    gradient: 'from-orange-600/20 to-amber-600/10',
    borderColor: 'rgba(245,158,11,0.25)',
    tagColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  },
  {
    id: 'dawn-athletics-2025',
    category: 'Athletics',
    title: 'Dawn Athletics Championship',
    description: '100m, 200m, 400m, 1500m, long jump, shot put, and relay events. Individual registrations. Age categories: U-18, U-25, Open.',
    date: 'Jul 10, 2025',
    deadline: 'Jul 5, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹200/event',
    type: 'Individual',
    maxTeams: null,
    prizePool: '₹20,000',
    status: 'upcoming',
    emoji: '🏃',
    gradient: 'from-purple-600/20 to-violet-600/10',
    borderColor: 'rgba(139,92,246,0.25)',
    tagColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    id: 'dawn-basketball-2025',
    category: 'Basketball',
    title: '3×3 Street Basketball',
    description: 'High-energy 3v3 format on outdoor courts. Teams of 4 (3 playing + 1 sub). This is urban basketball at its finest.',
    date: 'Aug 5 – Aug 10, 2025',
    deadline: 'Aug 1, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹600/team',
    type: 'Team (3+1)',
    maxTeams: 20,
    prizePool: '₹25,000',
    status: 'upcoming',
    emoji: '🏀',
    gradient: 'from-rose-600/20 to-pink-600/10',
    borderColor: 'rgba(244,63,94,0.25)',
    tagColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  },

]

const statusBadge = {
  open: { label: '● Open', className: 'badge-success' },
  upcoming: { label: '◉ Upcoming', className: 'badge-warning' },
  closed: { label: '○ Closed', className: 'text-text-tertiary bg-white/[0.04] border-white/[0.08]' },
}

export default function Sports() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? allEvents
    : allEvents.filter((e) => e.category === activeCategory)

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-32 pb-12 px-6 text-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(94,106,210,0.15) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
        <motion.div
          className="relative z-10 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label mb-4 inline-block">Sports Fest 2025</span>
          <h1 className="display-lg gradient-text mb-5">
            Six Sports.<br />One Championship.
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed">
            Register your team for DJ Nation's annual sports festival — the biggest youth
            NGO tournament in Telangana. Individual and team categories.
          </p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section className="px-6 pb-8 sticky top-16 z-20 py-4" style={{ background: 'rgba(5,5,6,0.85)', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
          <Filter size={16} className="text-text-tertiary flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`sport-pill flex-shrink-0 ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Events Grid */}
      <section className="page-section pt-4">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {filtered.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-text-tertiary">
              No events in this category yet. Check back soon!
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  )
}

function EventCard({ event, index }) {
  const badge = statusBadge[event.status]

  return (
    <motion.div
      className="glass-card overflow-hidden flex flex-col"
      style={{ borderColor: event.borderColor }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
    >
      {/* Top banner */}
      <div className={`px-6 pt-6 pb-4 bg-gradient-to-br ${event.gradient}`}>
        <div className="flex items-start justify-between mb-3">
          <span className={`badge ${event.tagColor}`}>{event.category}</span>
          <span className={`badge ${badge.className}`}>{badge.label}</span>
        </div>
        <span className="text-4xl mb-3 block">{event.emoji}</span>
        <h3
          className="text-xl text-text-primary leading-tight"
          style={{ fontFamily: 'Outfit', fontWeight: 700, letterSpacing: '-0.02em' }}
        >
          {event.title}
        </h3>
      </div>

      {/* Body */}
      <div className="px-6 py-4 flex flex-col gap-3 flex-1">
        <p className="text-sm text-text-secondary leading-relaxed">{event.description}</p>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-2 mt-1">
          {[
            { icon: Calendar, label: 'Date', value: event.date },
            { icon: MapPin, label: 'Venue', value: event.venue },
            { icon: Trophy, label: 'Prize Pool', value: event.prizePool },
            { icon: Users, label: 'Format', value: event.type },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-xs text-text-tertiary" style={{ fontFamily: 'JetBrains Mono' }}>{label}</span>
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Icon size={11} className="text-text-tertiary flex-shrink-0" />
                <span className="leading-tight">{value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Fee */}
        <div className="flex items-center justify-between py-3 border-t border-white/[0.05] mt-auto">
          <div>
            <div className="text-xs text-text-tertiary">Entry Fee</div>
            <div className="text-base text-text-primary font-display font-700" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
              {event.teamFee || event.fee}
            </div>
          </div>
          {event.maxTeams && (
            <div className="text-right">
              <div className="text-xs text-text-tertiary">Max Teams</div>
              <div className="text-sm text-text-primary font-600">{event.maxTeams}</div>
            </div>
          )}
        </div>

        {/* CTA */}
        <Button
          to={`/sports/${event.id}`}
          variant={event.status === 'open' ? 'primary' : 'ghost'}
          fullWidth
          iconRight={ArrowRight}
          size="md"
          disabled={event.status === 'closed'}
        >
          {event.status === 'open' ? 'Register Now' : event.status === 'upcoming' ? 'View Details' : 'Registration Closed'}
        </Button>
      </div>
    </motion.div>
  )
}
