/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14110F',
        sand: '#F4EFE9',
        clay: '#B5651D',
        stone: '#8A8378',
        tarp: '#2E5339',
        tarpLight: '#3E6B4A',
      },
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
