/** @type {import('tailwindcss').Config} */
const v = name => `rgb(var(--${name}) / <alpha-value>)`
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: v('cream'),
        'warm-white': v('warm-white'),
        charcoal: v('charcoal'),
        mid: v('mid'),
        light: v('light'),
        accent: v('accent'),
        'accent-light': v('accent-light'),
        bright: v('bright'),
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
