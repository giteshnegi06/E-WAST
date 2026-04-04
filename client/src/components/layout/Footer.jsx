import { Link } from 'react-router-dom'
import { Zap, Heart, Instagram, Twitter, Youtube, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const navSections = [
  {
    title: 'Platform',
    links: [
      { label: 'Sports Fest', to: '/sports' },
      { label: 'Blood Donor Network', to: '/blood-donor' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Volunteer', to: '/contact#volunteer' },
    ],
  },
  {
    title: 'Organisation',
    links: [
      { label: 'About DJ Nation', to: '/about' },
      { label: 'Mission & Vision', to: '/about#mission' },
      { label: 'Our Team', to: '/about#team' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Refund Policy', to: '/refund' },
    ],
  },
]

const socials = [
  { icon: Instagram, href: 'https://instagram.com/djnation', label: 'Instagram' },
  { icon: Twitter, href: 'https://twitter.com/djnation', label: 'Twitter' },
  { icon: Youtube, href: 'https://youtube.com/djnation', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border-soft">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-accent-gradient">
                <Zap size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display font-800 text-text-primary" style={{ fontFamily: 'Outfit', fontWeight: 800 }}>
                  DJ Nation
                </div>
                <div className="text-text-tertiary" style={{ fontSize: '0.6rem', letterSpacing: '0.08em' }}>
                  DAWN OF JUSTICE
                </div>
              </div>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs mb-6">
              A community-driven NGO empowering youth through sports, social welfare, and collaborative action. Registered NGO · Est. 2018.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-2.5">
              {[
                { icon: Mail, text: 'contact@djnation.org' },
                { icon: Phone, text: '+91 98765 XXXXX' },
                { icon: MapPin, text: 'Rampur Bhushar, Shimla, Himachal Pradesh, IN' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm text-text-secondary">
                  <Icon size={14} className="text-accent flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {navSections.map((section) => (
            <div key={section.title}>
              <h4
                className="text-xs font-600 text-text-tertiary uppercase tracking-widest mb-4"
                style={{ fontFamily: 'JetBrains Mono', letterSpacing: '0.12em' }}
              >
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {section.links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 flex items-center gap-1 group"
                    >
                      {label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-tertiary">
            © {new Date().getFullYear()} DJ Nation — Dawn of Justice. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-border-soft text-text-tertiary hover:text-text-primary hover:border-border-medium hover:bg-white/[0.04] transition-all duration-150"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <p className="text-xs text-text-tertiary flex items-center gap-1">
            Built with <Heart size={10} className="text-blood-red animate-pulse" /> for the community
          </p>
        </div>
      </div>
    </footer>
  )
}
