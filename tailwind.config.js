/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mint': '#7FDBCA',
        'sage': '#8BA888',
        'coral': '#FF9B7D',
        'wood': '#D4A373',
        'purple': '#C77DFF',
        'charcoal': '#2F4858',
        'wall': '#E8F3F1',
        primary: {
          50: '#F0F9F8',
          100: '#D5EDE9',
          200: '#7FDBCA',  // mint
          300: '#5ECDB8',
          400: '#3DBFA6',
          500: '#2DA88F',
          600: '#247A68',
          700: '#1B5C4E',
          800: '#133E35',
          900: '#0A1F1B',
        },
        accent: {
          50: '#FFF4F2',
          100: '#FFE8E2',
          200: '#FFD1C6',
          300: '#FFB7A7',
          400: '#FF9B7D',  // coral
          500: '#FF7A52',
          600: '#FF5A27',
          700: '#FC3900',
          800: '#C62D00',
          900: '#8A1F00',
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Open Sans', 'sans-serif'],
        'brand': ['Cantata One', 'serif'],
      },
    },
  },
  plugins: [],
} 