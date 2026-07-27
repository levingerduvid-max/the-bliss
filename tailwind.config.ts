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
        ink: "#08080c",
        charcoal: "#121218",
        surface: "#16161f",
        "surface-light": "#1e1e2a",
        line: "#2a2a38",
        blue: {
          DEFAULT: "#00d9ff",
          soft: "#5be6ff",
        },
        purple: {
          DEFAULT: "#b026ff",
          soft: "#d17bff",
        },
        orange: {
          DEFAULT: "#ff6a2b",
          soft: "#ff9760",
        },
        lime: {
          DEFAULT: "#c6ff2b",
          soft: "#dcff7a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(8,8,12,0) 0%, rgba(8,8,12,0.9) 85%, #08080c 100%)",
        "hero-glow":
          "radial-gradient(60% 60% at 50% 30%, rgba(176,38,255,0.25) 0%, rgba(0,217,255,0.12) 40%, rgba(8,8,12,0) 75%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(0, 217, 255, 0.45)",
        "glow-purple": "0 0 40px -8px rgba(176, 38, 255, 0.45)",
        "glow-lime": "0 0 40px -8px rgba(198, 255, 43, 0.45)",
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
