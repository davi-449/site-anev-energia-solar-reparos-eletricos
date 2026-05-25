/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,tsx,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0056b3', // Blue
          dark: '#003d7a',
        },
        secondary: {
          DEFAULT: '#28a745', // Green
          dark: '#1e7e34',
        },
        accent: {
          DEFAULT: '#ffc107', // Yellow/Orange
          dark: '#e0a800',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
