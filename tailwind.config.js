/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        'cedro-green': {
          DEFAULT: '#C8F4E3',
          dark: '#008B47',
          medium: '#C8F4E3',
          light: '#C8F4E3',
          pale: '#D4F5E8',
          pastel: '#B8EDD9',
        },
        'cedro-blue': {
          DEFAULT: '#0066B2',
          dark: '#1E3A5F',
          footer: '#1C2E3D',
        }
      },
    },
  },
  plugins: [],
}
