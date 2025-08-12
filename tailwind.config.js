/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary1: '#5543e4',
        primary2: '#8b34e8',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(20,23,40,0.08)',
      }
    },
  },
  plugins: [],
};