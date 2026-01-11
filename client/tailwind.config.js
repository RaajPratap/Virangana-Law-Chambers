/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Lexend', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1E3A5F',
          light: '#2D5A87',
        },
        accent: '#3B82F6',
        background: '#FFFFFF',
        surface: '#F8FAFC',
        text: '#0F172A',
        'text-secondary': '#475569',
        border: '#E2E8F0',
      },
    },
  },
  plugins: [],
}
