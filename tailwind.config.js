/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        jet: '#050505',
        charcoal: '#0E0E0E',
        acid: '#B6FF00',
      },
      fontFamily: {
        display: ['Anton', 'Oswald', 'sans-serif'],
        condensed: ['Oswald', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
