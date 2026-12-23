
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#142B4A",
        electric: "#2563EB",
        softblue: "#60A5FA",
        background: "#F8FAFC",
        charcoal: "#172033",
        slate: "#64748B",
        border: "#E2E8F0",
      },
    },
  },
  plugins: [],
};
