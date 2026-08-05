/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08090D',
          900: '#0B0E14',
          800: '#12141C',
          700: '#1A1D28',
          600: '#242836',
          500: '#343947',
        },
        chalk: {
          50: '#F7F6F3',
          100: '#F1EFEA',
          200: '#E5E2DB',
          300: '#C9C6BE',
        },
        signal: {
          400: '#9284FF',
          500: '#7B61FF',
          600: '#6247E0',
          700: '#4E39B8',
        },
        ember: {
          400: '#FF9A5F',
          500: '#FF7A45',
          600: '#E4602E',
        },
        teal: {
          400: '#4FE7D1',
          500: '#2DD4BF',
          600: '#1EB3A0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-light': 'linear-gradient(to right, rgba(11,14,20,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,14,20,0.05) 1px, transparent 1px)',
        'grid-dark': 'linear-gradient(to right, rgba(247,246,243,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,246,243,0.05) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(123,97,255,0.5)',
        'glow-ember': '0 0 40px -10px rgba(255,122,69,0.5)',
        card: '0 1px 2px rgba(0,0,0,0.04), 0 12px 32px -12px rgba(0,0,0,0.12)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSlow: {
          '0%,100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSlow: 'pulseSlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
