import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lipton: {
          green: "#2D7A3A",
          "green-light": "#4CAF50",
          "green-dark": "#1B5E20",
          yellow: "#F9D71C",
          "yellow-light": "#FFF176",
          "yellow-dark": "#F57F17",
          mint: "#E8F5E9",
          tea: "#81C784",
        },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #1B5E20 0%, #2D7A3A 50%, #388E3C 100%)",
        "card-gradient": "linear-gradient(180deg, #E8F5E9 0%, #FFFFFF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
