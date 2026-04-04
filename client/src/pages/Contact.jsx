import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Instagram, Twitter, Youtube, Send, CheckCircle2 } from "lucide-react";
import PageWrapper from '@/components/ui/PageWrapper'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'

const contactReasons = [
  'Sports Tournament Registration',
  'Blood Donor Network',
  'Volunteer Application',
  'Sponsorship / Partnership',
  'Media & Press',
  'General Enquiry',
]

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'contact@djnation.org', href: 'mailto:contact@djnation.org' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: Phone, label: 'Emergency (Blood)', value: '+91 80080 01234', href: 'tel:+918008001234' },
  { icon: MapPin, label: 'Address', value: 'DJ Nation HQ, Banjara Hills, Hyderabad – 500034', href: '#map' },
]

const socials = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/djnation', handle: '@djnation.official' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/djnation', handle: '@djnation' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/djnation', handle: 'DJ Nation TV' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', reason: '', message: '', volunteer: false })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(94,106,210,0.15) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label mb-4 inline-block">Contact Us</span>
            <h1 className="display-lg gradient-text mb-5">Let's talk.</h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              Whether it's a partnership, tournament query, blood emergency, or volunteer interest —
              our team responds within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="page-section pt-0">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left — Contact Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Contact Details */}
              <motion.div
                className="glass-card p-7"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-text-primary font-display font-700 mb-5" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                  Get in touch
                </h2>
                <div className="flex flex-col gap-4">
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-accent/10 border border-accent/15 flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                        <Icon size={15} className="text-accent" />
                      </div>
                      <div>
                        <div className="text-xs text-text-tertiary mb-0.5" style={{ fontFamily: 'JetBrains Mono' }}>{label}</div>
                        <div className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Social */}
              <motion.div
                className="glass-card p-7"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="text-text-primary font-display font-700 mb-4" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                  Follow Us
                </h3>
                <div className="flex flex-col gap-3">
                  {socials.map(({ icon: Icon, label, href, handle }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border-soft hover:border-border-medium hover:bg-white/[0.03] transition-all group"
                    >
                      <Icon size={18} className="text-text-secondary group-hover:text-text-primary transition-colors" />
                      <div>
                        <div className="text-xs text-text-tertiary">{label}</div>
                        <div className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Map placeholder */}
              <motion.div
                id="map"
                className="glass-card overflow-hidden h-52"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent/5 to-purple-500/5">
                  <MapPin size={28} className="text-accent opacity-50" />
                  <p className="text-xs text-text-tertiary text-center px-4">
                    Banjara Hills, Hyderabad<br />
                    Google Maps integration coming soon
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right — Contact Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="glass-card p-8">
                {submitted ? (
                  <motion.div
                    className="flex flex-col items-center justify-center gap-5 py-16 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-success/15 border border-success/25">
                      <CheckCircle2 size={32} className="text-success" />
                    </div>
                    <div>
                      <h2 className="text-xl text-text-primary font-display font-700 mb-2" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                        Message Sent!
                      </h2>
                      <p className="text-text-secondary">
                        We'll get back to you within 24 hours at <strong>{form.email}</strong>.
                      </p>
                    </div>
                    <Button variant="ghost" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', reason: '', message: '', volunteer: false }) }}>
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-text-primary font-display font-700 mb-6 text-xl" style={{ fontFamily: 'Outfit', fontWeight: 700 }}>
                      Send us a message
                    </h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>FULL NAME *</label>
                          <input
                            className="input-glass"
                            placeholder="Your full name"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>PHONE NUMBER</label>
                          <input
                            className="input-glass"
                            placeholder="+91 ..."
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>EMAIL ADDRESS *</label>
                        <input
                          className="input-glass"
                          placeholder="your@email.com"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>REASON FOR CONTACT *</label>
                        <select
                          className="input-glass"
                          required
                          value={form.reason}
                          onChange={(e) => setForm({ ...form, reason: e.target.value })}
                        >
                          <option value="" disabled>Select a reason...</option>
                          {contactReasons.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="text-xs text-text-tertiary mb-1.5 block" style={{ fontFamily: 'JetBrains Mono' }}>MESSAGE *</label>
                        <textarea
                          className="input-glass resize-none"
                          rows={5}
                          placeholder="Tell us more about your query..."
                          required
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                        />
                      </div>

                      {/* Volunteer checkbox */}
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded accent-accent"
                          checked={form.volunteer}
                          onChange={(e) => setForm({ ...form, volunteer: e.target.checked })}
                        />
                        <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                          I'm interested in volunteering with DJ Nation
                        </span>
                      </label>

                      <Button
                        variant="primary"
                        size="lg"
                        fullWidth
                        loading={loading}
                        icon={Send}
                      >
                        {loading ? 'Sending...' : 'Send Message'}
                      </Button>

                      <p className="text-xs text-text-tertiary text-center">
                        We'll respond within 24 hours. Emergency blood requests: call{' '}
                        <a href="tel:+918008001234" className="text-red-400 hover:text-red-300">8008-001-234</a>
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
