import { motion } from 'framer-motion'
import { Heart, Target, Eye, Award, Users, Calendar, MapPin, Mail, Phone, Linkedin } from "lucide-react";
import PageWrapper from '@/components/ui/PageWrapper'
import SectionHeader from '@/components/ui/SectionHeader'
import { Card } from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const teamMembers = [
  {
    name: 'Mohammed Irfan',
    role: 'Founder & President',
    bio: 'Visionary leader with 10+ years in community sports development and social welfare.',
    initials: 'MI',
    gradient: 'from-blue-500 to-indigo-600',
    social: { linkedin: '#', email: 'irfan@djnation.org' },
  },
  {
    name: 'Priya Sharma',
    role: 'VP — Blood Donor Network',
    bio: 'Medical professional dedicated to building the largest NGO blood network in Telangana.',
    initials: 'PS',
    gradient: 'from-rose-500 to-red-600',
    social: { linkedin: '#', email: 'priya@djnation.org' },
  },
  {
    name: 'Kiran Reddy',
    role: 'Sports Director',
    bio: 'Former state-level cricketer. Builds fair, competitive, and inclusive tournaments.',
    initials: 'KR',
    gradient: 'from-emerald-500 to-green-600',
    social: { linkedin: '#', email: 'kiran@djnation.org' },
  },
  {
    name: 'Aisha Khan',
    role: 'Volunteer Coordinator',
    bio: 'Manages 300+ volunteers across events, drives, and community outreach programs.',
    initials: 'AK',
    gradient: 'from-purple-500 to-violet-600',
    social: { linkedin: '#', email: 'aisha@djnation.org' },
  },
  {
    name: 'Suresh Babu',
    role: 'Head of Operations',
    bio: 'Logistics expert ensuring every event runs precisely, safely, and professionally.',
    initials: 'SB',
    gradient: 'from-orange-500 to-amber-600',
    social: { linkedin: '#', email: 'suresh@djnation.org' },
  },
  {
    name: 'Fatima Zahra',
    role: 'Community & Outreach',
    bio: 'Bridges DJ Nation with local communities, schools, and government bodies.',
    initials: 'FZ',
    gradient: 'from-cyan-500 to-sky-600',
    social: { linkedin: '#', email: 'fatima@djnation.org' },
  },
]

const milestones = [
  { year: '2018', event: 'DJ Nation founded with 50 members in Hyderabad' },
  { year: '2019', event: 'First inter-colony football tournament — 400 players' },
  { year: '2020', event: 'Blood donor network launched during COVID-19 crisis' },
  { year: '2021', event: 'Expanded to 4 cities; volunteer program started' },
  { year: '2022', event: 'Dawn T20 Championship — 1,200 cricketers, 8 districts' },
  { year: '2023', event: 'Sports Fest launched with 5 categories; 2,400 participants' },
  { year: '2024', event: '14 cities, 5,000+ athletes, 1,200+ blood donors' },
]

const values = [
  {
    icon: Heart,
    title: 'Community First',
    desc: 'Every decision we make is through the lens of what serves our community best.',
  },
  {
    icon: Award,
    title: 'Competitive Excellence',
    desc: 'We run world-class events with professional standards and deep fairness.',
  },
  {
    icon: Users,
    title: 'Inclusive by Design',
    desc: 'Open to all genders, backgrounds, and skill levels. Sport unites us.',
  },
  {
    icon: Target,
    title: 'Impact Driven',
    desc: 'We measure success by lives touched, not just trophies handed out.',
  },
]

export default function About() {
  return (
    <PageWrapper>
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-16 px-6 flex flex-col items-center text-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(94,106,210,0.15) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
        <motion.div
          className="relative z-10 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label mb-4 inline-block">About DJ Nation</span>
          <h1 className="display-lg gradient-text mb-5">
            More than an NGO.<br />A movement.
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed">
            Founded in 2018, DJ Nation — Dawn of Justice — has grown from a 50-member
            Hyderabad collective into a multi-city force for youth empowerment, sports excellence,
            and life-saving community action.
          </p>
        </motion.div>
      </section>

      {/* ── Mission & Vision ── */}
      <section id="mission" className="page-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Target,
                label: 'Our Mission',
                title: 'Empower youth through sport and service',
                desc: 'We create platforms where young people discover their potential — whether scoring winning goals, donating blood, or leading volunteer teams. Every programme we run is designed to build character alongside community.',
                accent: '#5E6AD2',
                bg: 'rgba(94,106,210,0.06)',
                border: 'rgba(94,106,210,0.15)',
              },
              {
                icon: Eye,
                label: 'Our Vision',
                title: 'A just society where no talent goes unnoticed',
                desc: 'We envision an India where every young person has access to organised sport, emergency medical aid, and meaningful volunteer opportunities — regardless of economic background or geography.',
                accent: '#8B5CF6',
                bg: 'rgba(139,92,246,0.06)',
                border: 'rgba(139,92,246,0.15)',
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="glass-card p-8 flex flex-col gap-5"
                style={{ borderColor: item.border, background: item.bg }}
                initial={{ opacity: 0, x: i === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-xl"
                  style={{ background: `${item.accent}18`, border: `1px solid ${item.accent}25` }}
                >
                  <item.icon size={22} style={{ color: item.accent }} />
                </div>
                <div>
                  <p className="section-label mb-2" style={{ '--accent': item.accent }}>{item.label}</p>
                  <h2 className="text-xl text-text-primary mb-3" style={{ fontFamily: 'Outfit', fontWeight: 700, letterSpacing: '-0.02em' }}>
                    {item.title}
                  </h2>
                  <p className="text-text-secondary leading-relaxed text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="page-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="Core Values" heading="What drives us" align="center" className="mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="glass-card p-6 flex flex-col gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -3 }}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-accent/10 border border-accent/15">
                  <v.icon size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-text-primary font-display font-600 mb-1.5" style={{ fontFamily: 'Outfit', fontWeight: 600 }}>
                    {v.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="page-section">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader label="Our Journey" heading="How we got here" align="center" className="mb-16" />
          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />

            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                className={`relative flex gap-6 mb-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-full bg-bg-elevated border-2 border-accent/40 z-10">
                  <span className="text-xs font-mono font-600 text-accent" style={{ fontFamily: 'JetBrains Mono' }}>
                    {m.year.slice(2)}
                  </span>
                </div>

                {/* Card */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${i % 2 === 0 ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8'}`}>
                  <div className="glass-card p-4">
                    <div className="text-xs font-mono text-accent mb-1" style={{ fontFamily: 'JetBrains Mono' }}>
                      {m.year}
                    </div>
                    <p className="text-sm text-text-secondary">{m.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section id="team" className="page-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            label="Leadership Team"
            heading="The people behind the mission"
            sub="A diverse team of athletes, medical professionals, and community leaders united by one purpose."
            align="center"
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                className="glass-card p-6 flex flex-col gap-4"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -3 }}
              >
                {/* Avatar */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${member.gradient} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-display font-700 text-lg" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                    {member.initials}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-text-primary font-display font-600 mb-0.5" style={{ fontFamily: 'Outfit', fontWeight: 600 }}>
                    {member.name}
                  </h3>
                  <p className="text-xs text-accent mb-3" style={{ fontFamily: 'JetBrains Mono' }}>
                    {member.role}
                  </p>
                  <p className="text-sm text-text-secondary leading-relaxed">{member.bio}</p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border-soft">
                  <a
                    href={`mailto:${member.social.email}`}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-text-tertiary hover:text-text-primary hover:bg-white/[0.05] border border-border-soft transition-all"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail size={14} />
                  </a>
                  <a
                    href={member.social.linkedin}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-text-tertiary hover:text-text-primary hover:bg-white/[0.05] border border-border-soft transition-all"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <Linkedin size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="page-section">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="display-md gradient-text mb-4">Ready to join the movement?</h2>
            <p className="text-text-secondary mb-8">
              Register for our upcoming sports tournament, become a blood donor, or volunteer with us.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button to="/sports" size="lg" variant="primary">Join Sports Fest</Button>
              <Button to="/contact" size="lg" variant="ghost">Contact Us</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  )
}
