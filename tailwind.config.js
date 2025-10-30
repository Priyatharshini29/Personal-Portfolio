/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#00FFFF', // teal accent
          soft: '#cc00ff',   // magenta tint
        },
      },
    },
  },
  plugins: [],
};