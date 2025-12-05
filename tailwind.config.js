/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'x-blue': '#1d9bf0',
        'x-blue-hover': '#1a8cd8',
        'x-dark': '#000000',
        'x-dark-hover': '#16181c',
        'x-light': '#ffffff',
        'x-light-bg': '#eff3f4',
        'x-border': '#2f3336',
        'x-border-light': '#eff3f4',
        'x-text-primary': '#ffffff',
        'x-text-secondary': '#71767b',
        'x-text-light': '#0f1419',
        'x-green': '#00ba7c',
        'x-red': '#f4212e',
        'x-yellow': '#ffd400',
      },
      fontFamily: {
        'chirp': ['TwitterChirp', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        'x': '16px',
        'x-sm': '12px',
        'x-lg': '9999px',
      },
      spacing: {
        'sidebar': '275px',
        'sidebar-collapsed': '88px',
      },
    },
  },
  plugins: [],
}

