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
          DEFAULT: '#1F2937',
          light: '#374151',
        },
        accent: '#4B5563',
        background: '#FFFFFF',
        surface: '#F8FAFC',
        text: '#111827',
        'text-secondary': '#0F172A',
        border: '##E5E7EB',
      },
    },
  },
  plugins: [],
}
