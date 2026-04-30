/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C8860A',
          mid:     '#D4940F',
          light:   '#F0B429',
          pale:    '#FFF3CC',
          bg:      '#FFFDF5',
        },
        cream: '#FFF8E7',
        church: {
          dark:  '#1C1200',
          dark2: '#3D2800',
          text:  '#2A1C00',
          gray:  '#7A6A50',
          border:'#E8D5A0',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
