import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F172A",
          dim: "#475569",
        },
        surface: {
          light: "rgba(255,255,255,0.68)",
          dark: "rgba(15,23,42,0.55)",
        },
        brand: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
          900: "#312E81",
        },
        sky: {
          400: "#38BDF8",
          500: "#0EA5E9",
        },
      },
      fontFamily: {
        display: ["Segoe UI", "system-ui", "-apple-system", "Helvetica Neue", "Arial", "sans-serif"],
        body: ["Inter var", "system-ui", "-apple-system", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 1px 1px, rgba(79,70,229,0.12) 1px, transparent 0)",
        "aurora":
          "radial-gradient(60% 50% at 20% 0%, rgba(56,189,248,0.25) 0%, rgba(56,189,248,0) 60%), radial-gradient(50% 40% at 90% 10%, rgba(99,102,241,0.28) 0%, rgba(99,102,241,0) 60%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(15,23,42,0.08)",
        "glass-lg": "0 20px 60px rgba(15,23,42,0.12)",
        glow: "0 0 0 1px rgba(99,102,241,0.15), 0 8px 30px rgba(99,102,241,0.18)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(56,189,248,0.5)" },
          "100%": { boxShadow: "0 0 0 10px rgba(56,189,248,0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.6s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
