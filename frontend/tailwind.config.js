/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}", // <--- Ye extra safety ke liye add karein
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}