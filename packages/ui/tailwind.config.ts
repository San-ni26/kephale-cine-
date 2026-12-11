import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Couleurs KÉPHALÉ
        kephale: {
          gold: "#D4A64A",
          "gold-dark": "#B8903D",
          "gold-light": "#E5C574",
          purple: "#671E84",
          "purple-dark": "#4F1665",
          "purple-light": "#8B2BAD",
          black: "#101010",
          "black-light": "#1A1A1A",
          ivory: "#F5F3EF",
        },
        // Nuances de gris pour le streaming
        gray: {
          950: "#0A0A0A",
          900: "#141414",
          850: "#181818",
          800: "#1F1F1F",
          700: "#2A2A2A",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-gold": "linear-gradient(135deg, #D4A64A 0%, #B8903D 100%)",
        "gradient-purple": "linear-gradient(135deg, #671E84 0%, #4F1665 100%)",
        "gradient-dark": "linear-gradient(180deg, transparent 0%, #101010 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
