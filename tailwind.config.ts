import type { Config } from "tailwindcss";

// All values mirror design.md Section 2. Components reference these tokens
// (or the CSS custom properties in tokens.css) - never raw hex.
const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "bg-deep": "#02111A",
        "bg-surface": "#0D1E26",
        "bg-subtle": "#F5F7F4",
        "brand-primary": "#1B6B3A",
        "brand-accent": "#F5A623",
        "brand-accent-soft": "#FFF3DC",
        "text-primary": "#0D1E26",
        "text-secondary": "#5C6B73",
        "text-inverse": "#FFFFFF",
        border: "#E2E8E4",
        "border-dark": "#1E3040",
        destructive: "#C0392B",
        success: "#15803D", // AA-safe green for text/icons (see tokens.css)
        warning: "#E67E22",
        info: "#2980B9",
        // Score band colours (design.md scoring rules)
        "score-red": "#C0392B",
        "score-orange": "#E67E22",
        "score-yellow": "#F5A623",
        "score-green": "#27AE60",
      },
      fontFamily: {
        display: ["Syne", "system-ui", "sans-serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      fontSize: {
        // [size, lineHeight] - families/weights applied via typography classes
        xs: ["11px", "16px"],
        sm: ["13px", "18px"],
        base: ["15px", "24px"],
        md: ["17px", "26px"],
        lg: ["20px", "28px"],
        xl: ["26px", "34px"],
        "2xl": ["36px", "42px"],
        "3xl": ["48px", "54px"],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
      boxShadow: {
        card: "0 1px 4px rgba(0,0,0,0.07), 0 4px 16px rgba(0,0,0,0.05)",
        modal: "0 8px 40px rgba(0,0,0,0.18)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        "pulse-soft": "pulseSoft 1.6s ease-in-out infinite",
        "fade-in": "fade-in 250ms cubic-bezier(0.16,1,0.3,1)",
        "slide-in-right": "slide-in-right 250ms cubic-bezier(0.16,1,0.3,1)",
        "scale-in": "scale-in 200ms cubic-bezier(0.16,1,0.3,1)",
      },
    },
  },
  plugins: [],
};

export default config;
