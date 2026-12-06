/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Light mode surfaces
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1E293B',
        },
        // Primary accent: Indigo
        primary: {
          light: '#6366F1',
          dark: '#818CF8',
          DEFAULT: '#6366F1',
        },
        // Secondary accent: Cyan
        secondary: {
          light: '#06B6D4',
          dark: '#22D3EE',
          DEFAULT: '#06B6D4',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
