/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 18px 48px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        ink: '#171717',
        paper: '#f7f8fa',
        line: '#e5e7eb',
        brand: '#2563eb',
      },
    },
  },
  plugins: [],
};
