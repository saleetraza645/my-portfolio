/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        fadeSlide: {
          '0%': { opacity: 0, transform: 'translateY(40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
      animation: {
        fadeSlide: 'fadeSlide 1.2s ease-out forwards',
        fadeIn: 'fadeIn 1.2s ease-out forwards',
      },
      fontFamily: {
        fira: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
};
