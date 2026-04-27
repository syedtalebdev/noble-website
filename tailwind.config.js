/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Navy reserved for the logo SVG only.
        navy: {
          700: '#1d2aa3',
          800: '#162280',
          900: '#0a1656',
          950: '#050b33',
        },
        // Primary brand: deep teal / emerald.
        brand: {
          50:  '#f0fbf7',
          100: '#d6f5e6',
          200: '#aae9cc',
          300: '#74d6ad',
          400: '#43bc8c',
          500: '#25a173',
          600: '#178460',
          700: '#136a4f',
          800: '#115541',
          900: '#0d3f31',
          950: '#062619',
        },
        // Accent: warm gold.
        accent: {
          50:  '#fff9e8',
          100: '#fff0c2',
          200: '#ffe48a',
          300: '#ffd24a',
          400: '#f7b91e',
          500: '#d99708',
          600: '#b07604',
          700: '#7d5304',
          800: '#503503',
          900: '#2e1e02',
        },
        // Surface tones.
        cream: {
          50:  '#fdfcf6',
          100: '#faf6e8',
          200: '#f3eccc',
          300: '#e8d99c',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'blob': 'blob 18s infinite',
        'spin-slow': 'spin 22s linear infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'shimmer': {
          '0%': { 'background-position': '-1000px 0' },
          '100%': { 'background-position': '1000px 0' },
        },
        'blob': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
      },
    },
  },
  plugins: [],
};
