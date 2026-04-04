// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#050506',
        'bg-surface': '#0c0c0f',
        'bg-elevated': '#141418',
        'bg-card': '#1a1a20',
        'accent': '#5E6AD2',
        'accent-light': '#7C87E0',
        'accent-glow': 'rgba(94,106,210,0.15)',
        'text-primary': '#EDEDEF',
        'text-secondary': '#8B8B9A',
        'text-tertiary': '#525260',
        'border-soft': 'rgba(255,255,255,0.06)',
        'border-medium': 'rgba(255,255,255,0.10)',
        'blood-red': '#DC2626',
        'blood-glow': 'rgba(220,38,38,0.2)',
        'success': '#22C55E',
        'warning': '#F59E0B',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(94,106,210,0.25), transparent)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
        'accent-gradient': 'linear-gradient(135deg, #5E6AD2 0%, #8B5CF6 100%)',
        'text-gradient': 'linear-gradient(135deg, #EDEDEF 0%, #5E6AD2 50%, #8B5CF6 100%)',
        'blood-gradient': 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)',
      },
      boxShadow: {
        'glass': '0 0 0 1px rgba(255,255,255,0.06), 0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 0 0 1px rgba(94,106,210,0.3), 0 8px 40px rgba(0,0,0,0.5)',
        'accent-glow': '0 0 40px rgba(94,106,210,0.3), 0 0 80px rgba(94,106,210,0.1)',
        'blood-glow': '0 0 40px rgba(220,38,38,0.3)',
        'nav': '0 1px 0 rgba(255,255,255,0.04), 0 4px 40px rgba(0,0,0,0.6)',
      },
      animation: {
        'blob': 'blob 8s ease-in-out infinite',
        'blob-slow': 'blob 12s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.5s ease-out',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(40px, -60px) scale(1.1)' },
          '66%': { transform: 'translate(-30px, 30px) scale(0.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      screens: {
        'xs': '375px',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
