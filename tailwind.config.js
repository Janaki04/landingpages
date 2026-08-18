/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Cursive script utility: font-bon-script
        'bon-script': ['"Bon Vivant Script"', 'cursive'],
        
        // Serif heading utility: font-bon-serif
        'bon-serif': ['"Bon Vivant Serif"', 'Georgia', 'serif'],

        // Default sans for body/UI text
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}