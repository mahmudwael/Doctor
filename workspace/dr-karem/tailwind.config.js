/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#318eff',
        dark: '#272727',
        lightbg: '#fdfdfd',
        text: '#555555',
        sectionbg: '#f9f9f9',
      },
      fontFamily: {
        tajawal: ['Tajawal', 'sans-serif'],
        ubuntu: ['Ubuntu', 'sans-serif'],
      },
      boxShadow: {
        card: '0 5px 20px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};