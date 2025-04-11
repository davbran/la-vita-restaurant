/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mint': '#7FDBCA',
        'coral': '#FF6B6B',
        'cactus': '#4F7942',
        'sunshine': '#FFD93D',
        'purple': '#B762C1',
        'sand': '#F5E6D3',
        'wood': '#966F33',
        'charcoal': '#2F4858'
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Open Sans', 'sans-serif'],
      },
      backgroundColor: {
        'wall': '#E8E6E1',
      }
    },
  },
  plugins: [],
} 