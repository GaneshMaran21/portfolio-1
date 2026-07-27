/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          primary: '#050505',
          secondary: '#111111',
          tertiary: '#1a1a1a',
        },
        noir: {
          bg: '#050505',
          cream: '#f2efe8',
          muted: '#b8b4ae',
          warm: '#d4c9b8',
        },
        ice: {
          DEFAULT: '#7dd3fc',
          bright: '#bae6fd',
        },
        steel: {
          DEFAULT: '#60a5fa',
        },
        accent: {
          blue: '#60a5fa',
          purple: '#7dd3fc',
          cyan: '#7dd3fc',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        script: ['Alex Brush', 'cursive'],
      },
    },
  },
  plugins: [],
}
