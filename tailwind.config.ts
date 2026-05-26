import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sage: {
          deep: "#436558",
          mid: "#7DA192",
          soft: "#A9CFBE",
          ink: "#15372C",
        },
        cream: {
          DEFAULT: "#FBF9F4",
          warm: "#F5EFDF",
          card: "#FFFFFF",
        },
        stone: { line: "#C1C8C3" },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        shine: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        aurora: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(20px,-30px) scale(1.05)" },
        },
      },
      animation: {
        shine: "shine 5s linear infinite",
        aurora: "aurora 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
