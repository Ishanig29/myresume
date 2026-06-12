/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff0f3',
          100: '#ffe3e8',
          200: '#ffcbd5',
          300: '#ffa2b4',
          400: '#ff6e8c',
          500: '#f43f68',
          600: '#e11d4d',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          950: '#4c0519',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(244, 63, 104, 0.08)',
        'glass-hover': '0 8px 32px 0 rgba(244, 63, 104, 0.15)',
        'glass-glow': '0 0 25px 5px rgba(244, 63, 104, 0.15)',
      },
    },
  },
  plugins: [],
}
