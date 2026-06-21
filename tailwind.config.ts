import type { Config } from "tailwindcss";

/**
 * Cihan Media Group — Tailwind CSS Configuration
 * Drop this into any Tailwind project to get the full brand token set.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF8C24",
          "orange-deep": "#FF733B",
          black: "#090F32",
          gold: "#FFCD45",
          blue: "#007BFF",
          violet: "#6A45FF",
          pink: "#FF1292",
          green: "#00C851",
          yellow: "#FFE500",
        },
        orange: {
          50: "#FFF5EB",
          100: "#FFE6CC",
          200: "#FFCC99",
          300: "#FFB266",
          400: "#FF9933",
          500: "#FF8C24",
          600: "#FF733B",
          700: "#E65C00",
          800: "#CC5200",
          900: "#993D00",
          DEFAULT: "#FF8C24",
        },
        surface: {
          white: "#FFFFFF",
          "mint-light": "#F5FFF5",
          mint: "#E8FAF3",
        },
        primary: {
          DEFAULT: "hsl(28 100% 57%)",
          foreground: "hsl(0 0% 100%)",
        },
        secondary: {
          DEFAULT: "hsl(228 73% 12%)",
          foreground: "hsl(0 0% 100%)",
        },
        accent: {
          DEFAULT: "hsl(28 100% 57%)",
          foreground: "hsl(0 0% 100%)",
        },
        background: "hsl(0 0% 100%)",
        foreground: "hsl(225 9% 29%)",
        muted: {
          DEFAULT: "hsl(130 100% 98%)",
          foreground: "hsl(225 2% 29%)",
        },
        border: "hsl(210 20% 90%)",
        input: "hsl(210 20% 90%)",
        ring: "hsl(28 100% 57%)",
        destructive: {
          DEFAULT: "hsl(346 100% 57%)",
          foreground: "hsl(0 0% 100%)",
        },
      },
      backgroundImage: {
        "gradient-pink-red": "linear-gradient(-90deg, #FF7DF2 0%, #FF275B 100%)",
        "gradient-orange": "linear-gradient(135deg, #FF8C24, #FF733B)",
        "gradient-gold": "linear-gradient(135deg, #FFCD45, #FFE500)",
      },
      fontFamily: {
        sans: ["gordita", "system-ui", "-apple-system", "sans-serif"],
        display: ["recoleta", "Georgia", "serif"],
        accent: ["eustache", "cursive"],
        handwritten: ["noteworthy", "cursive"],
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "16px",
        DEFAULT: "12px",
      },
      boxShadow: {
        card: "0 30px 80px rgba(0, 40, 100, 0.05)",
        elevated: "0 10px 40px rgba(0, 40, 100, 0.08)",
        soft: "0 5px 20px rgba(0, 0, 0, 0.05)",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        "3xl": "64px",
        "4xl": "80px",
        section: "100px",
      },
    },
  },
  plugins: [],
};

export default config;
