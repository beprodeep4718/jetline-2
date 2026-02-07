/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'aviation-blue': '#2A3B4C', // Dark blue from header
        'aviation-dark': '#1a1a1a', // Footer dark
        'aviation-accent': '#F59E0B', // Orange/Gold buttons
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Clean modern font
      }
    },
  },
  plugins: [],
}