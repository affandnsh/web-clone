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
        ivory: '#F7F3EF',
        canvas: '#F7F3EF',
        beige: '#E9DFD6',
        recessed: '#E9DFD6',
        mauve: '#B9A5B5',
        'deep-mauve': '#927D91',
        taupe: '#C9BDB5',
        charcoal: '#29262B',
        ink: '#29262B',
        plum: '#473A46',
        muted: '#6B626B',
        surface: '#FCF9F6',
        hairline: '#DDD2CC',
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
          '0 14px 40px -14px rgba(41, 38, 43, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.78)',
        'glass-hover':
          '0 22px 54px -16px rgba(41, 38, 43, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
        island:
          '0 16px 40px -12px rgba(41, 38, 43, 0.22), inset 0 1px 0 rgba(247, 243, 239, 0.28)',
        'mauve-glow':
          '0 14px 36px -12px rgba(146, 125, 145, 0.34), inset 0 1px 0 rgba(252, 249, 246, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
