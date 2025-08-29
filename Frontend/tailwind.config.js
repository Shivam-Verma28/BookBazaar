/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: "#3b82f6",   // blue-500
          secondary: "#22c55e", // green-500 ✅ (badge-secondary will now be green)
          accent: "#fbbf24",    // amber-400
          neutral: "#1f2937",
          "base-100": "#ffffff",
        },
      },
      "light",
      "dark",
    ],
  },
};
