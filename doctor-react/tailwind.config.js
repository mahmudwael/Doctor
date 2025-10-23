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
        text: '#555555',
        section: '#f9f9f9',
        lightbg: '#fdfdfd',
      },
      fontFamily: {
        tajawal: ['Tajawal', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        ubuntu: ['Ubuntu', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 5px 20px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};
