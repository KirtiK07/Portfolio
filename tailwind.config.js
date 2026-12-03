/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: "#060818",
        panel: "#11132b",
        panel2: "#181a3d",
        accent: "#8b5cf6",
        accent2: "#22d3ee",
        muted: "#a5a8c8",
        soft: "#dcd8ff",
      },
      fontFamily: { sans: ["Poppins", "sans-serif"] },
      boxShadow: { card: "0 30px 80px -20px rgba(16, 12, 60, 0.9)" },
    },
  },
  plugins: [],
};
