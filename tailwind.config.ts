import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#ff5a1f",
          dark: "#e14a12",
          light: "#fff3ec",
        },
        ink: "#111114",
        muted: "#6b7280",
        line: "#eceaf0",
        lilac: "#f5f1fb",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        sans: ["system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(17,17,20,.06), 0 8px 24px -16px rgba(17,17,20,.25)",
      },
    },
  },
  plugins: [],
};

export default config;
