/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: "#4FA89C", dark: "#3E8E83", light: "#E5F1EF" },
        ink: "#141414",
        cream: "#F6F5F2",
        coral: "#F0685B",
        gold: "#F5B301",
      },
      fontFamily: {
        display: ['"Archivo"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
      maxWidth: { article: "720px", band: "1080px" },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(20,20,20,0.12)",
        card: "0 10px 40px -12px rgba(20,20,20,0.18)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: { marquee: "marquee 24s linear infinite" },
    },
  },
  plugins: [],
};
