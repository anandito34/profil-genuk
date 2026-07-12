/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -28px rgba(15, 23, 42, 0.28)",
        card: "0 12px 35px -22px rgba(15, 23, 42, 0.26)",
        cobalt: "0 18px 55px -24px rgba(37, 99, 235, 0.55)",
      },
    },
  },
  plugins: [],
};
