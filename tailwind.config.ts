import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        brand: {
          purple: "#6c5ce7",
          "purple-light": "#b5adf5",
          "purple-bg": "#f4f3ff",
          dark: "#1a1040",
          navy: "#2d2060",
        },
      },
    },
  },
  plugins: [],
};

export default config;
