/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8F6F1', // Soft off-white
        primary: '#2C2C2C', // Warm charcoal text
        accent: '#7A9A7E', // Muted sage / forest green
        hoverAccent: '#607F64' // Darker for hover
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
