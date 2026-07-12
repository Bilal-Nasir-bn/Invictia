/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'invictia': {
          'dark':    '#050810',   // deepest background
          'navy':    '#0A0F1E',   // primary background
          'navy2':   '#0D1526',   // card background
          'blue':    '#00D4FF',   // electric blue — primary accent
          'blue-dim':'#0099BB',   // dimmer blue for borders
          'purple':  '#8B5CF6',   // violet — secondary accent
          'purple2': '#6D3FC9',   // deeper purple
          'glow':    '#00D4FF33', // transparent blue for glow halos
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest2': '0.3em',
        'widest3': '0.4em',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px #00D4FF44, 0 0 40px #00D4FF22' },
          '50%':       { boxShadow: '0 0 30px #00D4FF88, 0 0 60px #00D4FF44' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'gradient-shift': {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        }
      },
      animation: {
        'glow-pulse':      'glow-pulse 3s ease-in-out infinite',
        'float':           'float 4s ease-in-out infinite',
        'fade-up':         'fade-up 0.6s ease-out forwards',
        'gradient-shift':  'gradient-shift 6s ease infinite',
      },
      backgroundSize: {
        'gradient-xl': '200% 200%',
      }
    },
  },
  plugins: [],
}
