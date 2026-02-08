/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-roast': '#3E2723',
        'chocolate': '#5D4037',
        'caramel': '#8D6E63',
        'latte': '#D7CCC8',
        'cream': '#EFEBE9',
      },
      fontFamily: {
        'heading': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
