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
        accent: '#f97316',
        'accent-dark': '#ea580c',
        'accent-light': '#fed7aa',
      },
      backgroundColor: {
        'dark-primary': '#0f0f0f',
        'dark-secondary': '#1a1a1a',
        'dark-tertiary': '#262626',
      },
      textColor: {
        'dark-primary': '#ffffff',
        'dark-secondary': '#d4d4d8',
        'dark-tertiary': '#a1a1aa',
      },
    },
  },
  plugins: [],
}
