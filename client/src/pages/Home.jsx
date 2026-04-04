import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, animate } from 'framer-motion'
import { ArrowRight, ChevronDown, Zap, Users, Trophy, Heart, MapPin, Calendar, UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'
import PageWrapper from '@/components/ui/PageWrapper'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'
import { useInView } from 'react-intersection-observer'

// ── Stats Data ──────────────────────────────────────────────
const stats = [
  { number: 5000, suffix: '+', label: 'Athletes Registered', icon: Trophy, highlight: true },
  { number: 1200, suffix: '+', label: 'Blood Donors', icon: Heart },
  { number: 300, suffix: '+', label: 'Volunteers', icon: Users },
  { number: 14, suffix: '', label: 'Cities Reached', icon: MapPin },
]

// ── Featured Events ─────────────────────────────────────────
const events = [
  {
    id: 1,
    tag: 'Vollyball',
    title: 'Volleyball League 2025',
    date: 'Mar 15 – Apr 10, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹500',
    spots: '32 teams',
    color: 'from-blue-500/20 to-indigo-600/10',
    borderColor: 'border-blue-500/20',
    tagColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    id: 2,
    tag: 'Cricket',
    title: 'Dawn T20 Championship',
    date: 'Apr 20 – May 5, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹800',
    spots: '16 teams',
    color: 'from-emerald-500/20 to-green-600/10',
    borderColor: 'border-emerald-500/20',
    tagColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 3,
    tag: 'Kabaddi',
    title: 'Justice Kabaddi League',
    date: 'Jun 1 – Jun 20, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    fee: '₹400',
    spots: '24 teams',
    color: 'from-orange-500/20 to-amber-600/10',
    borderColor: 'border-orange-500/20',
    tagColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  },
]

// ── Blood Groups ─────────────────────────────────────────────
const bloodGroups = ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-']

// ── Our Impact Work ──────────────────────────────────────────
const workItems = [
  { year: '2024', title: 'Annual Sports Meet', participants: '2,400+', img: null },
  { year: '2024', title: 'Blood Drive — Eid Special', units: '380 units', img: null },
  { year: '2023', title: 'Youth Football League', participants: '1,600+', img: null },
]

export default function Home() {
  return (
    <PageWrapper>
      <HeroSection />
      <StatsSection />
      <EventsSection />
      <BloodCTASection />
      <WorkSection />
      <VolunteerCTASection />
      <ContactCTASection />
    </PageWrapper>
  )
}

// ─────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────
function HeroSection() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.4], [0, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-16">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(94,106,210,0.18) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6"
        style={{ y, opacity }}
      >
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/25 bg-accent/8 text-accent text-sm font-mono tracking-wider"
          style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          REGISTRATIONS OPEN — SPORTS FEST 2026
          <ArrowRight size={12} />
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="display-xl text-balance">
            <span className="text-text-primary">Where </span>
            <span className="gradient-text">Justice</span>
            <br />
            <span className="text-text-primary">Meets </span>
            <span
              style={{
                background: 'linear-gradient(135deg, #EDEDEF 30%, #5E6AD2 70%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Action.
            </span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-text-secondary text-lg leading-relaxed max-w-2xl text-balance"
          style={{ fontFamily: 'DM Sans' }}
        >
          DJ Nation (Dawn of Justice) is building a community where youth thrive through sport,
          blood drives save lives, and volunteers drive meaningful change.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 pt-2"
        >
          <Button to="/sports" size="lg" variant="primary" iconRight={ArrowRight}>
            Register for Sports Fest
          </Button>
          <Button to="/blood-donor" size="lg" variant="blood">
            🩸 Donate Blood
          </Button>
          <Button to="/about" size="lg" variant="ghost">
            Learn About Us
          </Button>
        </motion.div>

        {/* Trusted badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="flex flex-wrap justify-center items-center gap-6 pt-4"
        >
          {[
            '🏆 5000+ Athletes',
            '🩸 1200+ Donors',
            '🌍 14 Cities',
          ].map((item) => (
            <span key={item} className="text-sm text-text-tertiary flex items-center gap-1.5">
              {item}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-tertiary"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs font-mono tracking-widest" style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem' }}>
          SCROLL
        </span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────
// STATS
// ─────────────────────────────────────────────────────────────
function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="page-section" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-card p-6 flex flex-col gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {stat.icon && (
                <div className={`w-10 h-10 flex items-center justify-center rounded-xl ${
                  stat.highlight
                    ? 'bg-accent/15 border border-accent/20'
                    : 'bg-white/[0.04] border border-white/[0.06]'
                }`}>
                  <stat.icon size={20} className={stat.highlight ? 'text-accent' : 'text-text-secondary'} />
                </div>
              )}
              <div>
                <div className={`stat-number ${stat.highlight ? 'gradient-text-accent' : 'text-text-primary'}`}>
                  <AnimatedNumber value={stat.number} inView={inView} />
                  <span style={{ fontSize: '0.6em', color: 'var(--accent)' }}>{stat.suffix}</span>
                </div>
                <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AnimatedNumber({ value, inView }) {
  const nodeRef = useRef(null)
  
  useEffect(() => {
    const node = nodeRef.current
    if (!node || !inView) return
    
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate(v) {
        node.textContent = Math.round(v).toLocaleString()
      }
    })
    return () => controls.stop()
  }, [value, inView])

  return <span ref={nodeRef}>0</span>
}

// ─────────────────────────────────────────────────────────────
// EVENTS PREVIEW
// ─────────────────────────────────────────────────────────────
function EventsSection() {
  return (
    <section className="page-section">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Sports Fest 2025"
          heading="Compete. Win. <br/>Make History."
          sub="Register your team for India's most exciting youth NGO sports tournament. Multiple categories, cash prizes, and trophies."
          align="left"
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              className={`glass-card p-6 flex flex-col gap-4 bg-gradient-to-br ${event.color} ${event.borderColor} border`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
            >
              {/* Tag */}
              <span className={`badge ${event.tagColor} self-start`}>
                {event.tag}
              </span>

              {/* Title */}
              <h3
                className="text-xl text-text-primary leading-tight"
                style={{ fontFamily: 'Outfit', fontWeight: 700, letterSpacing: '-0.02em' }}
              >
                {event.title}
              </h3>

              {/* Info */}
              <div className="flex flex-col gap-2">
                {[
                  { icon: Calendar, text: event.date },
                  { icon: MapPin, text: event.venue },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-sm text-text-secondary">
                    <Icon size={13} className="text-text-tertiary flex-shrink-0" />
                    {text}
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.05]">
                <div>
                  <div className="text-xs text-text-tertiary">Entry Fee</div>
                  <div className="text-base font-display font-700 text-text-primary" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                    {event.fee}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-text-tertiary">Open Spots</div>
                  <div className="text-sm text-success font-600">{event.spots}</div>
                </div>
              </div>

              <Link
                to={`/sports/${event.id}`}
                className="btn-ghost text-sm text-center py-2.5 px-4 mt-1"
              >
                View & Register →
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button to="/sports" variant="ghost" size="md" iconRight={ArrowRight}>
            View All Events
          </Button>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────
// BLOOD CTA
// ─────────────────────────────────────────────────────────────
function BloodCTASection() {
  return (
    <section className="page-section">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-red-500/15 p-12 md:p-16"
          style={{
            background: 'linear-gradient(135deg, rgba(220,38,38,0.08) 0%, rgba(5,5,6,0.9) 60%)',
          }}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Background glow */}
          <div
            className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-center lg:text-left max-w-xl">
              <div className="section-label text-red-400 mb-4" style={{ '--accent': '#EF4444' }}>
                Blood Donor Network
              </div>
              <h2
                className="display-md text-text-primary mb-4"
                style={{ fontFamily: 'Outfit', fontWeight: 800, letterSpacing: '-0.03em' }}
              >
                One donation can{' '}
                <span className="gradient-text-blood">save three lives.</span>
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Join our emergency blood donor network. Search donors by blood group and city.
                Register now to help someone in their most critical moment.
              </p>
            </div>

            {/* Blood group grid */}
            <div className="flex-shrink-0">
              <div className="grid grid-cols-4 gap-2.5 mb-6">
                {bloodGroups.map((group) => (
                  <Link
                    key={group}
                    to={`/blood-donor?group=${group}`}
                    className="blood-group-badge hover:scale-105 transition-transform duration-150"
                  >
                    {group}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <Button to="/blood-donor" variant="blood" size="lg" fullWidth>
                  🩸 Find a Donor
                </Button>
                <Button to="/blood-donor#register" variant="ghost" size="md" fullWidth>
                  Register as Donor
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────
// OUR WORK PREVIEW
// ─────────────────────────────────────────────────────────────
function WorkSection() {
  return (
    <section className="page-section">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Our Impact"
          heading="Real work. <br/>Real change."
          sub="From grassroots football leagues to life-saving blood drives — here's what DJ Nation has accomplished."
          align="left"
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {workItems.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card overflow-hidden group"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -3 }}
            >
              {/* Image placeholder */}
              <div className="h-44 bg-gradient-to-br from-accent/10 to-purple-500/5 border-b border-border-soft flex items-center justify-center">
                <div className="text-4xl opacity-30">🏆</div>
              </div>
              <div className="p-5 flex flex-col gap-2">
                <span className="badge badge-accent">{item.year}</span>
                <h3 className="text-text-primary font-display font-600 text-base" style={{ fontFamily: 'Outfit', fontWeight: 600 }}>
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary">
                  {item.participants && `${item.participants} participants`}
                  {item.units && `${item.units} collected`}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button to="/our-work" variant="ghost" iconRight={ArrowRight}>
            View All Our Work
          </Button>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────
// CONTACT CTA
// ─────────────────────────────────────────────────────────────
function ContactCTASection() {
  return (
    <section className="page-section">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="glass-card p-12 md:p-16 text-center flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px 0px 0px 0px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Get Involved</span>
          <h2
            className="display-md gradient-text max-w-2xl"
            style={{ fontFamily: 'Outfit', fontWeight: 800, letterSpacing: '-0.03em' }}
          >
            Be part of something bigger than a game.
          </h2>
          <p className="text-text-secondary max-w-lg">
            Whether you're an athlete, a blood donor, a volunteer, or a sponsor —
            DJ Nation welcomes you. Join thousands already making a difference.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" size="lg" variant="primary" iconRight={ArrowRight}>
              Get in Touch
            </Button>
            <Button to="/about" size="lg" variant="ghost">
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────
// VOLUNTEER CTA
// ─────────────────────────────────────────────────────────────
function VolunteerCTASection() {
  return (
    <section className="page-section bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px 0px 0px 0px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start gap-6"
          >
            <span className="section-label text-purple-400" style={{ '--accent': '#A855F7' }}>
              Join the Team
            </span>
            <h2 className="display-md text-balance" style={{ fontFamily: 'Outfit', fontWeight: 800, letterSpacing: '-0.03em' }}>
              <span className="text-text-primary">Become a </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
                Volunteer.
              </span>
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed max-w-xl">
              We need passionate hands to organize sportsfests, coordinate blood drives, and guide our community initiatives.
              Gain valuable leadership experience while making a true impact.
            </p>
            <ul className="flex flex-col gap-3 py-2 text-text-secondary">
              <li className="flex items-center gap-3"><Zap size={18} className="text-purple-400" /> Event Management & Logistics</li>
              <li className="flex items-center gap-3"><Heart size={18} className="text-red-400" /> Campaign Outreach</li>
              <li className="flex items-center gap-3"><Users size={18} className="text-blue-400" /> Community Building</li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px 0px 0px 0px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 md:p-10"
            style={{ borderColor: 'rgba(168, 85, 247, 0.2)' }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl text-text-primary mb-2" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                Volunteer Application
              </h3>
              <p className="text-sm text-text-tertiary">Take the first step to join our team.</p>
            </div>
            
            <form className="flex flex-col gap-4" onSubmit={(e) => {
              e.preventDefault();
              toast.success("Application received! Our team will contact you shortly.");
            }}>
              <div>
                <label className="text-xs text-text-tertiary mb-1.5 block font-mono">FULL NAME</label>
                <input className="input-glass w-full" placeholder="John Doe" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-text-tertiary mb-1.5 block font-mono">PHONE</label>
                  <input className="input-glass w-full" placeholder="+91 ..." />
                </div>
                <div>
                  <label className="text-xs text-text-tertiary mb-1.5 block font-mono">CITY</label>
                  <input className="input-glass w-full" placeholder="e.g. Rampur Bhushar" />
                </div>
              </div>
              <div>
                <label className="text-xs text-text-tertiary mb-1.5 block font-mono">HOW CAN YOU HELP?</label>
                <select className="input-glass w-full text-text-secondary">
                  <option value="">Select an area of interest</option>
                  <option value="events">Events & Coordination</option>
                  <option value="marketing">Marketing & Social Media</option>
                  <option value="blood">Blood Drive Support</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <Button variant="primary" fullWidth size="md" className="mt-2 bg-purple-600 hover:bg-purple-700 hover:border-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]">
                Submit Application
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

