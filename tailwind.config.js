/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ritzy: {
          cream: '#FFFBF7',
          burgundy: '#AC2B55',
          blue: '#DFECFF',
          border: '#B1D1FF',
          lume: '#F3EAEA',
          maison: '#A36171',
          shop: '#EED0DC',
          muted: '#A1A1A1',
        },
      },
      fontFamily: {
        symphony: ['"Symphony Pro"', '"Symphony"', '"Imperial Script"', '"Pinyon Script"', 'cursive'],
        script: ['"Pinyon Script"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        times: ['"Tinos"', '"Times New Roman"', 'Times', 'serif'],
        sans: ['"Glacial Indifference"', '"Jost"', 'system-ui', 'sans-serif'],
        display: ['"Montserrat"', '"Glacial Indifference"', '"Jost"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
