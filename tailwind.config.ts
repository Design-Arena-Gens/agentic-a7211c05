import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        midnight: {
          DEFAULT: "#0F172A",
          50: "#E4E9F6",
          100: "#CBD5F1",
          200: "#9CAFD9",
          300: "#6B89C1",
          400: "#4665A5",
          500: "#2F4C93",
          600: "#1F3971",
          700: "#152956",
          800: "#0F1C3B",
          900: "#0B132A"
        }
      }
    }
  },
  plugins: [],
};

export default config;
