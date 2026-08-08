/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        nav: "0 18px 50px rgba(0, 0, 0, 0.28)",
        "nav-scrolled": "0 24px 70px rgba(0, 0, 0, 0.42)",
      },
    },
  },
  plugins: [],
};
