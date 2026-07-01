/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0D0D0D',
        paper: '#F8F7F4',
        mid: '#6B6B6B',
        light: '#E8E6E1',
        brand: '#2563FF',
        brandLight: '#EEF3FF',
        violet: '#7C3AED',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
