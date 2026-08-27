/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#0066CC", // Deep Blue
        secondary: "#00A8E8", // Cyan
        accent: "#F0F8FF", // Light Blue
        dark: "#003366", // Dark Blue
        success: "#4CAF50", // Green
        warning: "#FF9800", // Amber
        error: "#F44336", // Red
        info: "#00A8E8", // Cyan
      },
    },
  },
  plugins: [],
};
