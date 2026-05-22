/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './lib/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2f7',
          100: '#d5dfe9',
          200: '#abbfd4',
          300: '#7d9eba',
          400: '#4f7ea1',
          500: '#2d6289',
          600: '#1d4f72',
          700: '#163d59',
          800: '#0f2c41',
          900: '#0F1B2D',
          950: '#070e18',
        },
        amber: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#F59E0B',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        cream: '#FAFAF8',
      },
      fontFamily: {
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.03em',
      },
      lineHeight: {
        relaxed: '1.7',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(15,27,45,0.08), 0 1px 2px rgba(15,27,45,0.04)',
        'card-hover': '0 8px 24px rgba(15,27,45,0.14), 0 2px 6px rgba(15,27,45,0.06)',
        'amber': '0 4px 14px rgba(245,158,11,0.35)',
      },
    },
  },
  plugins: [],
}
