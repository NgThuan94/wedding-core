import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wedding: {
          primary: 'hsl(var(--color-primary) / <alpha-value>)',
          accent: 'hsl(var(--color-accent) / <alpha-value>)',
          bg: 'hsl(var(--color-bg) / <alpha-value>)',
          text: 'hsl(var(--color-text) / <alpha-value>)',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      fontSize: {
        'heading-hero': 'clamp(2.5rem, 6vw, 5rem)',
        'heading-section': 'clamp(1.75rem, 4vw, 3rem)',
        'heading-sub': 'clamp(1.25rem, 3vw, 2rem)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
