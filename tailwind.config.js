/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./index.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4A90E2",
        secondary: "#F8E71C",
        text: "#333333",
        background: "#F9F9F9",
        border: "#E0E0E0",
        white: "#FFFFFF",
      },
      fontFamily: {
        lexend: ["Lexend_400Regular"],
        lexendBold: ["Lexend_700Bold"],
      },
      borderRadius: {
        full: 9999,
      },
    },
  },
  // Removed explicit empty plugins array to avoid NativeWind passing Tailwind 'plugins' key into Babel plugin options.
};
