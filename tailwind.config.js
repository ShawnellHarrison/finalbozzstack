/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        boss: {
          black:   '#050505',
          dark:    '#0d0d0d',
          card:    '#111111',
          glass:   '#161616',
          border:  '#1e1e1e',
          red:     '#ff3c00',
          'red-hot': '#ff0000',
          'red-dark': '#5c1000',
          orange:  '#ffae00',
          gold:    '#ffd700',
          'gold-dim': '#b8860b',
          text:    '#f0f0f0',
          muted:   '#a0a0a0',
          subtle:  '#555555',
        },
      },
      fontFamily: {
        boss: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-boss':   'linear-gradient(135deg, #ff3c00 0%, #ffae00 100%)',
        'gradient-fire':   'linear-gradient(135deg, #ff0000 0%, #ff3c00 50%, #ffae00 100%)',
        'gradient-gold':   'linear-gradient(135deg, #b8860b 0%, #ffd700 50%, #b8860b 100%)',
        'gradient-dark':   'linear-gradient(180deg, #0d0d0d 0%, #050505 100%)',
        'gradient-card':   'linear-gradient(135deg, #111111 0%, #161616 100%)',
        'gradient-battle': 'linear-gradient(90deg, #3a0800 0%, #050505 50%, #2a1800 100%)',
        'gradient-hud':    'linear-gradient(180deg, rgba(255,60,0,0.12) 0%, transparent 100%)',
        'gradient-glass':  'linear-gradient(135deg, rgba(255,60,0,0.06) 0%, rgba(255,174,0,0.03) 100%)',
      },
      boxShadow: {
        'boss-red':    '0 0 20px rgba(255,60,0,0.5), 0 0 40px rgba(255,60,0,0.2)',
        'boss-orange': '0 0 20px rgba(255,174,0,0.5)',
        'boss-gold':   '0 0 20px rgba(255,215,0,0.5), 0 0 40px rgba(255,215,0,0.2)',
        'boss-glow':   '0 0 30px rgba(255,60,0,0.5), 0 0 60px rgba(255,60,0,0.2)',
        'hud':         'inset 0 0 0 1px rgba(255,60,0,0.15)',
        'card-hover':  '0 8px 32px rgba(0,0,0,0.8)',
      },
      animation: {
        'pulse-red':    'pulseRed 2s ease-in-out infinite',
        'pulse-gold':   'pulseGold 2s ease-in-out infinite',
        'float':        'float 3s ease-in-out infinite',
        'scan':         'scan 3s linear infinite',
        'glow-text':    'glowText 2s ease-in-out infinite',
        'slide-up':     'slideUp 0.3s ease-out',
        'fade-in':      'fadeIn 0.4s ease-out',
        'scale-in':     'scaleIn 0.3s ease-out',
        'rgb':          'rgb 4s linear infinite',
        'march':        'march 8s linear infinite',
      },
      keyframes: {
        pulseRed: {
          '0%,100%': { boxShadow: '0 0 20px rgba(255,60,0,0.4)' },
          '50%':     { boxShadow: '0 0 50px rgba(255,60,0,0.9), 0 0 80px rgba(255,60,0,0.3)' },
        },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 15px rgba(255,215,0,0.4)' },
          '50%':     { boxShadow: '0 0 40px rgba(255,215,0,0.8), 0 0 60px rgba(255,215,0,0.3)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-6px)' },
        },
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
        glowText: {
          '0%,100%': { textShadow: '0 0 10px rgba(255,60,0,0.5)' },
          '50%':     { textShadow: '0 0 30px rgba(255,60,0,1), 0 0 60px rgba(255,174,0,0.5)' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        rgb: {
          '0%':   { borderColor: '#ff3c00' },
          '33%':  { borderColor: '#ffae00' },
          '66%':  { borderColor: '#ffd700' },
          '100%': { borderColor: '#ff3c00' },
        },
        march: {
          '0%':   { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 0' },
        },
      },
    },
  },
  plugins: [],
};
