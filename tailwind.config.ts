import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      colors: {
        "otlob-ember": "#FF6A3D",
        "otlob-ink": "#14121F",
        "otlob-ash": "#E4E0DB",
        "otlob-olive": "#4E7A5B",
        "otlob-sun": "#FFC045",
        "otlob-cream": "#FFF7F0"
      },
      boxShadow: {
        brand: "0 20px 45px -30px rgba(20, 18, 31, 0.45)",
        floating: "0 10px 40px -20px rgba(20, 18, 31, 0.35)"
      },
      animation: {
        "pulse-soft": "pulse-soft 3s ease-in-out infinite"
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
