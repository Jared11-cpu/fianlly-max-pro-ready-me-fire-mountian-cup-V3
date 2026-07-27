/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        sans: ['"HarmonyOS Sans SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      colors: {
        river: 'rgb(var(--color-river) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        jade: 'rgb(var(--color-jade) / <alpha-value>)',
        tower: 'rgb(var(--color-tower) / <alpha-value>)',
        mist: 'rgb(var(--color-mist) / <alpha-value>)',
        night: 'rgb(var(--color-night) / <alpha-value>)',
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        gold: 'rgb(var(--color-gold) / <alpha-value>)',
        white: 'rgb(var(--color-white) / <alpha-value>)',
      },
      boxShadow: {
        soft: '0 24px 70px rgb(var(--color-ink) / 0.13)',
        glow: '0 18px 60px rgb(var(--color-jade) / 0.24)',
      },
      backgroundImage: {
        'river-grid':
          'linear-gradient(rgb(var(--color-river) / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--color-river) / 0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
