import type { Config } from 'tailwindcss'

/** Reads a colour stored as an RGB triplet so Tailwind opacity modifiers keep working. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const cloth = (name: string) => ({
  DEFAULT: token(name),
  deep: token(`${name}-deep`),
  tint: token(`${name}-tint`),
})

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: { sm: '560px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1680px' },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#fff',
      ink: { DEFAULT: token('ink'), soft: token('ink-soft') },
      paper: { DEFAULT: token('paper'), deep: token('paper-deep') },
      cord: token('cord'),
      fly: cloth('fly'),
      pray: cloth('pray'),
      eat: cloth('eat'),
      walk: cloth('walk'),
      stay: cloth('stay'),
      // Whatever flag the current page or block hangs under. Set by the .tone-* classes.
      cloth: cloth('cloth'),
    },
    fontFamily: {
      display: ["'Eczar Variable'", 'Eczar', 'Georgia', 'serif'],
      sans: ["'Anek Latin Variable'", "'Anek Latin'", 'system-ui', 'sans-serif'],
    },
    fontSize: {
      giant: ['clamp(7.5rem, 29vw, 31rem)', { lineHeight: '0.78', letterSpacing: '-0.035em', fontWeight: '800' }],
      hero: ['clamp(3.1rem, 7.6vw, 8.25rem)', { lineHeight: '0.9', letterSpacing: '-0.025em', fontWeight: '800' }],
      title: ['clamp(2.35rem, 5vw, 5rem)', { lineHeight: '0.96', letterSpacing: '-0.02em', fontWeight: '800' }],
      head: ['clamp(1.7rem, 2.8vw, 2.6rem)', { lineHeight: '1.05', letterSpacing: '-0.012em', fontWeight: '700' }],
      sub: ['clamp(1.3rem, 1.7vw, 1.55rem)', { lineHeight: '1.18', fontWeight: '700' }],
      lede: ['clamp(1.2rem, 1.6vw, 1.5rem)', { lineHeight: '1.42' }],
      read: ['clamp(1.125rem, 1.35vw, 1.28rem)', { lineHeight: '1.62' }],
      base: ['1.0625rem', { lineHeight: '1.56' }],
      sm: ['0.9375rem', { lineHeight: '1.45' }],
      xs: ['0.8125rem', { lineHeight: '1.4' }],
    },
    extend: {
      spacing: { gutter: 'var(--gutter)', section: 'var(--section)' },
      maxWidth: { page: '104rem', measure: '38rem', wide: '46rem' },
      transitionTimingFunction: {
        drop: 'cubic-bezier(.2, 1.15, .35, 1)',
        out: 'cubic-bezier(.16, 1, .3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config
