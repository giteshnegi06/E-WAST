import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Trophy, Users, Clock, ArrowLeft, CheckCircle2, ChevronRight } from 'lucide-react'
import PageWrapper from '@/components/ui/PageWrapper'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

// In production this would come from an API
const eventData = {
  'volleyball-2025': {
    id: 'volleyball-2025',
    category: 'Volleyball',
    emoji: '🏐',
    title: 'Volleyball League 2025',
    tagline: 'Indoor 6-a-side volleyball championship — Men\'s & Women\'s categories',
    description: `The DJ Nation Volleyball League brings together the sharpest spikers and most agile liberos from across Telangana. Teams compete in a round-robin group stage followed by a high-energy knockout bracket. Professional court standards, certified referees, and an electrifying crowd atmosphere.`,
    longDesc: `
      <ul>
        <li>16 teams per category (Men\'s &amp; Women\'s)</li>
        <li>Round-robin group stage — top 2 per group advance</li>
        <li>Knockout format: QF → SF → Final</li>
        <li>Best of 3 sets per match (5-set final)</li>
        <li>FIVB-standard rules enforced</li>
      </ul>
    `,
    date: 'September 1 – September 15, 2025',
    registrationDeadline: 'August 25, 2025',
    venue: 'Patbangla Ground, Rampur Bhushar',
    address: 'Patbangla Ground, Rampur Bhushar, Uttar Pradesh',
    fee: '₹350',
    teamFee: '₹2,800',
    type: 'Team (6+2)',
    maxTeams: 16,
    prizePool: '₹20,000',
    prizes: ['🥇 Champion: ₹12,000 + Trophy', '🥈 Runner-Up: ₹6,000 + Medal', '🥉 3rd Place: ₹2,000 + Medal', '⭐ Best Spiker & Best Libero'],
    gradient: 'from-cyan-600/20 to-sky-600/10',
    borderColor: 'rgba(6,182,212,0.25)',
    tagColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    rules: [
      'Teams must consist of 6 players + up to 2 substitutes',
      'All players must be 16+ years old',
      'Government-issued ID required at registration',
      'Team captain must submit player list 48 hrs before match',
      'Proper sports shoes and knee pads are mandatory',
      'Both Men\'s and Women\'s categories available — register separately',
    ],
    status: 'open',
  },
}

const steps = ['Team Details', 'Player Info', 'Documents', 'Payment']

export default function SportsFest() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const event = eventData[slug]
  const [step, setStep] = useState(0)
  const [regType, setRegType] = useState('team')
  const [form, setForm] = useState({ teamName: '', captainName: '', captainPhone: '', captainEmail: '' })

  if (!event) {
    return (
      <PageWrapper>
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-text-secondary">
          <div className="text-5xl">🏆</div>
          <p>Event not found.</p>
          <Button to="/sports" variant="ghost" icon={ArrowLeft}>Back to Sports</Button>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      {/* Back nav */}
      <div className="pt-24 px-6 max-w-7xl mx-auto">
        <Link to="/sports" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8">
          <ArrowLeft size={15} /> Back to Sports Fest
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — Event Details */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Header Card */}
            <motion.div
              className={`glass-card p-8 bg-gradient-to-br ${event.gradient}`}
              style={{ borderColor: event.borderColor }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className={`badge ${event.tagColor} mb-3`}>{event.category}</span>
              <div className="text-5xl mb-4">{event.emoji}</div>
              <h1
                className="text-text-primary mb-2"
                style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', letterSpacing: '-0.03em' }}
              >
                {event.title}
              </h1>
              <p className="text-text-secondary mb-6">{event.tagline}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: Calendar, label: 'Date', value: event.date.split('–')[0].trim() },
                  { icon: MapPin, label: 'Venue', value: 'Gachibowli, Hyd' },
                  { icon: Trophy, label: 'Prize', value: event.prizePool },
                  { icon: Users, label: 'Max Teams', value: event.maxTeams },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="glass-card p-3 text-center" style={{ background: 'rgba(0,0,0,0.3)' }}>
                    <Icon size={16} className="text-accent mx-auto mb-1" />
                    <div className="text-xs text-text-tertiary mb-0.5">{label}</div>
                    <div className="text-sm text-text-primary font-600">{value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-text-primary font-display font-700 mb-3 text-lg" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                About this Event
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">{event.description}</p>
              <div
                className="text-text-secondary text-sm leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1.5"
                dangerouslySetInnerHTML={{ __html: event.longDesc }}
              />
            </motion.div>

            {/* Prizes */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <h2 className="text-text-primary font-display font-700 mb-4 text-lg" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                Prize Structure
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.prizes.map((prize) => (
                  <div key={prize} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <span className="text-xl">{prize.split(' ')[0]}</span>
                    <span className="text-sm text-text-secondary">{prize.slice(2)}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Rules */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-text-primary font-display font-700 mb-4 text-lg" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                Rules & Eligibility
              </h2>
              <div className="flex flex-col gap-2.5">
                {event.rules.map((rule) => (
                  <div key={rule} className="flex items-start gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={15} className="text-success flex-shrink-0 mt-0.5" />
                    {rule}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Registration Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <motion.div
                className="glass-card p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {/* Step indicator */}
                <div className="flex items-center gap-1 mb-6 overflow-hidden">
                  {steps.map((s, i) => (
                    <div key={s} className="flex items-center gap-1 flex-1">
                      <div
                        className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                          i <= step ? 'bg-accent' : 'bg-white/[0.08]'
                        }`}
                      />
                    </div>
                  ))}
                </div>
                <div className="text-xs text-text-tertiary mb-1" style={{ fontFamily: 'JetBrains Mono' }}>
                  Step {step + 1} of {steps.length}
                </div>
                <h2 className="text-lg text-text-primary font-display font-700 mb-5" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                  {steps[step]}
                </h2>

                {/* Step 1 — Team Details */}
                {step === 0 && (
                  <div className="flex flex-col gap-4">
                    {/* Type toggle */}
                    <div>
                      <label className="text-xs text-text-tertiary mb-2 block" style={{ fontFamily: 'JetBrains Mono' }}>
                        REGISTRATION TYPE
                      </label>
                      <div className="flex rounded-xl overflow-hidden border border-border-soft">
                        {['team', 'individual'].map((t) => (
                          <button
                            key={t}
                            onClick={() => setRegType(t)}
                            className={`flex-1 py-2.5 text-sm font-600 capitalize transition-all ${
                              regType === t
                                ? 'bg-accent text-white'
                                : 'text-text-secondary hover:text-text-primary'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {regType === 'team' && (
                      <div>
                        <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>TEAM NAME</label>
                        <input
                          className="input-glass"
                          placeholder="e.g., FC Hyderabad Stars"
                          value={form.teamName}
                          onChange={(e) => setForm({ ...form, teamName: e.target.value })}
                        />
                      </div>
                    )}

                    <div>
                      <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>
                        {regType === 'team' ? 'CAPTAIN NAME' : 'YOUR NAME'}
                      </label>
                      <input
                        className="input-glass"
                        placeholder="Full name"
                        value={form.captainName}
                        onChange={(e) => setForm({ ...form, captainName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>PHONE NUMBER</label>
                      <input
                        className="input-glass"
                        placeholder="+91 98765 43210"
                        type="tel"
                        value={form.captainPhone}
                        onChange={(e) => setForm({ ...form, captainPhone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>EMAIL ADDRESS</label>
                      <input
                        className="input-glass"
                        placeholder="captain@email.com"
                        type="email"
                        value={form.captainEmail}
                        onChange={(e) => setForm({ ...form, captainEmail: e.target.value })}
                      />
                    </div>

                    <Button
                      variant="primary"
                      fullWidth
                      iconRight={ChevronRight}
                      onClick={() => setStep(1)}
                      disabled={!form.captainName || !form.captainPhone || !form.captainEmail}
                    >
                      Continue
                    </Button>
                  </div>
                )}

                {/* Step 2 — Player Info */}
                {step === 1 && (
                  <div className="flex flex-col gap-4">
                    <p className="text-sm text-text-secondary">
                      Add all {regType === 'team' ? 'team members (11 players + up to 4 subs)' : 'your sports details'} below.
                    </p>
                    <div className="p-4 rounded-xl border border-accent/15 bg-accent/5 text-sm text-text-secondary">
                      🔒 Player data is securely stored and only used for tournament purposes.
                    </div>
                    <Button variant="primary" fullWidth iconRight={ChevronRight} onClick={() => setStep(2)}>
                      Continue
                    </Button>
                    <button onClick={() => setStep(0)} className="text-sm text-text-tertiary text-center hover:text-text-secondary transition-colors">
                      ← Back
                    </button>
                  </div>
                )}

                {/* Step 3 — Documents */}
                {step === 2 && (
                  <div className="flex flex-col gap-4">
                    <p className="text-sm text-text-secondary">
                      Upload ID proof for all players (Aadhaar / School ID / College ID).
                    </p>
                    <div
                      className="border-2 border-dashed border-border-medium rounded-xl p-8 text-center cursor-pointer hover:border-accent/30 transition-colors"
                      onDragOver={(e) => e.preventDefault()}
                    >
                      <div className="text-3xl mb-2">📄</div>
                      <p className="text-sm text-text-secondary">Drag & drop files or <span className="text-accent">browse</span></p>
                      <p className="text-xs text-text-tertiary mt-1">PDF, JPG, PNG · Max 5MB each</p>
                    </div>
                    <Button variant="primary" fullWidth iconRight={ChevronRight} onClick={() => setStep(3)}>
                      Continue to Payment
                    </Button>
                    <button onClick={() => setStep(1)} className="text-sm text-text-tertiary text-center hover:text-text-secondary transition-colors">
                      ← Back
                    </button>
                  </div>
                )}

                {/* Step 4 — Payment */}
                {step === 3 && (() => {
                  const feeStr = event.teamFee || event.fee || '0'
                  const feeNum = parseInt(feeStr.replace(/[^\d]/g, ''), 10) || 0
                  const total = feeNum + 50
                  
                  return (
                  <div className="flex flex-col gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-border-soft">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-text-secondary">Registration</span>
                        <span className="text-text-primary">{event.teamFee || event.fee}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-text-secondary">Platform Fee</span>
                        <span className="text-text-primary">₹50</span>
                      </div>
                      <div className="divider mb-3" />
                      <div className="flex justify-between font-display font-700" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                        <span className="text-text-primary">Total</span>
                        <span className="gradient-text-accent">₹{total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-text-tertiary p-3 rounded-xl bg-white/[0.02] border border-border-soft">
                      🔒 Secured by Razorpay · UPI, Cards, Net Banking
                    </div>

                    <Button variant="primary" fullWidth size="lg" onClick={() => {
                        toast.success("Payment successful! Registration confirmed.");
                        setTimeout(() => navigate('/sports'), 2000);
                    }}>
                      Pay ₹{total.toLocaleString('en-IN')} via Razorpay
                    </Button>
                    <button onClick={() => setStep(2)} className="text-sm text-text-tertiary text-center hover:text-text-secondary transition-colors">
                      ← Back
                    </button>
                  </div>
                  )
                })()}

                {/* Deadline warning */}
                <div className="mt-5 flex items-center gap-2 text-xs text-warning p-3 rounded-xl border border-warning/20 bg-warning/5">
                  <Clock size={13} />
                  Registration deadline: {event.registrationDeadline}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
