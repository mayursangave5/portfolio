/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'apple-gray': '#f5f5f7',
        'apple-dark': '#000000',
        'apple-card': '#1c1c1e',
        'apple-blue': '#0071e3',
        'apple-text-gray': '#86868b',
      }
    },
  },
  plugins: [],
}
