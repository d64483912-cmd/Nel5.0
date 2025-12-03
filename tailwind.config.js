/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./{components,pages,sections,styles,utils}/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        nelson: {
          bg: {
            light: '#FDFCF8',
            dark: '#1C1B1A',
          },
          surface: {
            light: '#F4EFEA',
            dark: '#2D2A26',
          },
          border: {
            light: '#E7E5E4',
            dark: '#44403C',
          },
          primary: '#D97706', // Amber 600
          secondary: '#65A30D', // Lime 600 (Clinical)
          text: {
            main: '#292524', // Stone 800
            muted: '#78716C', // Stone 500
            inverse: '#F5F5F4',
          }
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    }
  },
  plugins: [],
}
