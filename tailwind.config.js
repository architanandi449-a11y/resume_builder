/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Ink & foil palette — a dark "document" theme instead of a generic
        // near-black + neon combo. Brass/gold stands in for a foil-stamped
        // achievement; teal is the secondary "success / copied" accent.
        ink: {
          950: "#0A0D12",
          900: "#0E1218",
          800: "#131822",
          700: "#1A212C",
          600: "#232C3A",
        },
        paper: {
          100: "#F4F1EA",
          200: "#EDEFF2",
          400: "#B7BEC9",
          500: "#8B93A1",
        },
        brass: {
          300: "#E8C784",
          400: "#D4A657",
          500: "#BE8F3E",
          600: "#9C7430",
        },
        teal: {
          300: "#8FE9D8",
          400: "#4FD1C5",
          500: "#33ADA2",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)",
        "hero-glow":
          "radial-gradient(60% 50% at 50% 0%, rgba(212,166,87,0.16) 0%, rgba(212,166,87,0) 70%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
        "glass-inset": "inset 0 1px 0 0 rgba(255,255,255,0.06)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
