import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Heart, Users, Camera, Calendar, ArrowRight, Filter } from 'lucide-react'
import PageWrapper from '@/components/ui/PageWrapper'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'

const categories = ['All', 'Sports', 'Blood Drives', 'Community', 'Volunteers', 'Awards']
const years = ['All Years', '2024', '2023', '2022', '2021']

const stats = [
  { icon: Trophy, value: '25+', label: 'Tournaments Organised' },
  { icon: Heart, value: '3,400+', label: 'Blood Units Collected' },
  { icon: Users, value: '300+', label: 'Active Volunteers' },
  { icon: Camera, value: '50+', label: 'Events Documented' },
]

const works = [
  { id: 1, category: 'Sports', year: '2024', title: 'DJ Nation Super Cup 2024', desc: 'Our largest football tournament to date — 32 teams, 352 players, 15 match days.', impact: '352 players', emoji: '⚽' },
  { id: 2, category: 'Blood Drives', year: '2024', title: 'Ramadan Blood Drive 2024', desc: 'Community blood donation camp during Ramadan. 380 units collected in a single week.', impact: '380 units', emoji: '🩸' },
  { id: 3, category: 'Sports', year: '2024', title: 'Dawn T20 Championship 2024', desc: '16 teams, 160 cricketers competing across 28 matches over 2 weeks.', impact: '160 cricketers', emoji: '🏏' },
  { id: 4, category: 'Volunteers', year: '2024', title: 'Volunteer Training Camp', desc: '3-day residential camp for 60 volunteers. Leadership, first-aid, and event management training.', impact: '60 volunteers', emoji: '🤝' },
  { id: 5, category: 'Community', year: '2023', title: 'Youth Leadership Summit', desc: 'Annual summit bringing together student leaders from 14 colleges across Hyderabad.', impact: '420 students', emoji: '🎓' },
  { id: 6, category: 'Sports', year: '2023', title: 'Justice Kabaddi League 2023', desc: 'First-ever Kabaddi tournament by DJ Nation. 24 teams, U-21 and Open categories.', impact: '240 players', emoji: '🤼' },
  { id: 7, category: 'Blood Drives', year: '2023', title: 'World Blood Donor Day Camp', desc: 'City-wide blood donation initiative across 5 locations. Partnership with Apollo Hospitals.', impact: '520 units', emoji: '❤️' },
  { id: 8, category: 'Awards', year: '2023', title: 'NGO Excellence Award 2023', desc: 'DJ Nation recognised by Telangana Government for Outstanding Community Sports Development.', impact: 'State Award', emoji: '🏆' },
  { id: 9, category: 'Community', year: '2022', title: 'Cleanliness Drive — 5 Colonies', desc: 'Environmental cleanliness campaign across 5 colonies with 200 volunteers.', impact: '200 volunteers', emoji: '🌿' },
]

const galleryItems = [
  { id: 1, category: 'Sports', year: '2024', color: 'from-blue-500/20 to-indigo-600/10', emoji: '⚽', title: 'Super Cup Final' },
  { id: 2, category: 'Blood Drives', year: '2024', color: 'from-red-500/20 to-rose-600/10', emoji: '🩸', title: 'Blood Camp' },
  { id: 3, category: 'Volunteers', year: '2024', color: 'from-purple-500/20 to-violet-600/10', emoji: '🤝', title: 'Volunteer Day' },
  { id: 4, category: 'Sports', year: '2023', color: 'from-emerald-500/20 to-green-600/10', emoji: '🏏', title: 'T20 Finals' },
  { id: 5, category: 'Community', year: '2023', color: 'from-amber-500/20 to-orange-600/10', emoji: '🎓', title: 'Leadership Summit' },
  { id: 6, category: 'Awards', year: '2023', color: 'from-yellow-500/20 to-amber-600/10', emoji: '🏆', title: 'NGO Award' },
  { id: 7, category: 'Sports', year: '2022', color: 'from-cyan-500/20 to-sky-600/10', emoji: '🏃', title: 'Athletics Meet' },
  { id: 8, category: 'Blood Drives', year: '2022', color: 'from-pink-500/20 to-rose-600/10', emoji: '❤️', title: 'Donation Camp' },
  { id: 9, category: 'Community', year: '2022', color: 'from-lime-500/20 to-green-600/10', emoji: '🌿', title: 'Clean Drive' },
]

export default function OurWork() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeYear, setActiveYear] = useState('All Years')
  const [view, setView] = useState('work') // 'work' | 'gallery'

  const filteredWorks = works.filter((w) =>
    (activeCategory === 'All' || w.category === activeCategory) &&
    (activeYear === 'All Years' || w.year === activeYear)
  )

  const filteredGallery = galleryItems.filter((g) =>
    (activeCategory === 'All' || g.category === activeCategory) &&
    (activeYear === 'All Years' || g.year === activeYear)
  )

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(94,106,210,0.15) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label mb-4 inline-block">Our Work</span>
            <h1 className="display-lg gradient-text mb-5">
              Actions speak<br />louder.
            </h1>
            <p className="text-text-secondary text-lg leading-relaxed max-w-2xl mx-auto">
              From championship football to emergency blood drives — every event we run is a
              chapter in a story of community transformation.
            </p>
          </motion.div>

          {/* Impact Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="glass-card p-5 flex flex-col items-center gap-3 text-center"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                whileHover={{ y: -2 }}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-accent/10 border border-accent/15">
                  <s.icon size={20} className="text-accent" />
                </div>
                <div className="stat-number gradient-text-accent">{s.value}</div>
                <div className="text-xs text-text-secondary">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* View Toggle + Filters */}
      <section className="sticky top-16 z-20 py-3 border-b border-border-soft" style={{ background: 'rgba(5,5,6,0.9)', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          {/* View toggle */}
          <div className="flex rounded-xl overflow-hidden border border-border-soft flex-shrink-0">
            {[
              { id: 'work', label: '📋 Events & Work' },
              { id: 'gallery', label: '🖼 Gallery' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className={`px-4 py-2 text-sm font-600 transition-all ${
                  view === id ? 'bg-accent text-white' : 'text-text-secondary hover:text-text-primary'
                }`}
                style={{ fontFamily: 'Outfit', fontWeight: 600 }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={14} className="text-text-tertiary" />
            <div className="flex gap-1.5 overflow-x-auto">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCategory(c)}
                  className={`sport-pill text-xs flex-shrink-0 ${activeCategory === c ? 'active' : ''}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <select
              className="input-glass py-1.5 px-3 text-sm w-36"
              value={activeYear}
              onChange={(e) => setActiveYear(e.target.value)}
            >
              {years.map((y) => <option key={y}>{y}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="page-section pt-10">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            {view === 'work' ? (
              <motion.div
                key="work"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredWorks.map((item, i) => (
                  <motion.div
                    key={item.id}
                    className="glass-card p-6 flex flex-col gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    whileHover={{ y: -3 }}
                  >
                    <div className="flex items-start justify-between">
                      <span className="badge badge-accent">{item.year}</span>
                      <span className="text-3xl">{item.emoji}</span>
                    </div>
                    <div>
                      <p className="text-xs text-text-tertiary mb-1" style={{ fontFamily: 'JetBrains Mono' }}>{item.category.toUpperCase()}</p>
                      <h3 className="text-text-primary font-display font-700 mb-2" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                        {item.title}
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 pt-3 border-t border-border-soft">
                      <div className="text-xs text-text-tertiary">Impact:</div>
                      <div className="text-sm text-success font-600">{item.impact}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="gallery"
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredGallery.map((item, i) => (
                  <motion.div
                    key={item.id}
                    className={`glass-card overflow-hidden group cursor-pointer aspect-square flex flex-col items-center justify-center bg-gradient-to-br ${item.color}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-5xl mb-3">{item.emoji}</div>
                    <p className="text-xs text-text-secondary text-center px-3">{item.title}</p>
                    <p className="text-xs text-text-tertiary mt-1">{item.year}</p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {(view === 'work' ? filteredWorks : filteredGallery).length === 0 && (
            <div className="text-center py-24 text-text-tertiary">
              Nothing found with these filters.
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  )
}
