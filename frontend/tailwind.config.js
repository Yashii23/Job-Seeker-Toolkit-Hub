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
        brand: {
          50: '#f3f6ff',
          100: '#ebf0ff',
          500: '#1e50ff',
          600: '#0052cc',
          700: '#0039a6',
          900: '#063970',
        },
        darkbg: {
          50: '#1e293b',
          100: '#0f172a',
          200: '#0b0f19',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
