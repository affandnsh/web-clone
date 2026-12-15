import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF0E6',
        canvas: '#F7F3EF',
        beige: '#E9DFD6',
        blush: '#E1C7BA',
        recessed: '#E9DFD6',
        mauve: '#B9A5B5',
        'dusty-blush': '#D8959B',
        'soft-mauve': '#C77389',
        'deep-mauve': '#8E4A4D',
        'royal-mauve': '#927D91',
        taupe: '#8F8A87',
        'taupe-light': '#C9BDB5',
        charcoal: '#2E2E2E',
        ink: '#29262B',
        plum: '#473A46',
        muted: '#6B626B',
        surface: '#FCF9F6',
        hairline: '#DDD2CC',
        sage: '#AEBF97',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        glass: '1.375rem',
        'glass-lg': '1.875rem',
        'glass-xl': '2.25rem',
      },
      boxShadow: {
        glass:
          '0 14px 40px -14px rgba(46, 46, 46, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.78)',
        'glass-hover':
          '0 22px 54px -16px rgba(46, 46, 46, 0.13), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
        island:
          '0 14px 36px -12px rgba(46, 46, 46, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
        'mauve-glow':
          '0 14px 36px -12px rgba(142, 74, 77, 0.28), inset 0 1px 0 rgba(255, 251, 248, 0.42)',
        'plum-glow':
          '0 14px 36px -12px rgba(142, 74, 77, 0.28), inset 0 1px 0 rgba(255, 251, 248, 0.42)',
      },
    },
  },
  plugins: [],
};

export default config;
