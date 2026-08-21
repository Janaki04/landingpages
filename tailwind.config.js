/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'bon-script': ['"Bon Vivant Script"', 'cursive'],
        
        'bon-serif': ['"Bon Vivant Serif"', 'Georgia',],

        "outfit": ['Outfit', 'sans-serif'],

        "raleway": ['Raleway', 'sans-serif'],

      },
    },
  },
  plugins: [],
}