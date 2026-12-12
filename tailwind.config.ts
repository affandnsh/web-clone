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
        canvas: '#F7F3EF',
        recessed: '#E9DFD6',
        mauve: '#B9A5B5',
        plum: '#382A32',
        ink: '#29262B',
        muted: '#77717A',
        surface: '#FCF9F6',
        hairline: '#E8DED9',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      borderRadius: {
        glass: '1.5rem',
        'glass-lg': '2rem',
      },
      boxShadow: {
        glass:
          '0 12px 40px -12px rgba(56, 42, 50, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        'glass-hover':
          '0 20px 50px -14px rgba(56, 42, 50, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        'plum-glow':
          '0 14px 34px -10px rgba(56, 42, 50, 0.35), inset 0 1px 0 rgba(252, 249, 246, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
