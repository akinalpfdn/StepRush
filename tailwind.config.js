/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7ed',
          100: '#fdedd4',
          200: '#fbd7a5',
          300: '#f8bb6d',
          400: '#f59532',
          500: '#f3770a',
          600: '#e45d05',
          700: '#bd4508',
          800: '#97370e',
          900: '#7a2f0f',
        },
        cream: {
          50: '#faf8f5',
          100: '#f5f1eb',
          200: '#ebe2d4',
          300: '#dfd0bc',
          400: '#d1b99a',
          500: '#c4a27a',
          600: '#b68f62',
          700: '#9a7551',
          800: '#7d5f45',
          900: '#664e3b',
        },
        warm: {
          50: '#faf8f5',
          100: '#f5f1eb',
          200: '#ebe2d4',
          300: '#dfd0bc',
          400: '#d1b99a',
          500: '#c4a27a',
          600: '#b68f62',
          700: '#9a7551',
          800: '#7d5f45',
          900: '#664e3b',
        }
      }
    },
  },
  plugins: [],
}
