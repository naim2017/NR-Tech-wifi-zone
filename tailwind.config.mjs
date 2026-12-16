/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
    },
    extend: {
      colors: {
        // NR logo blue (navy 900 = logo navy)
        brand: {
          DEFAULT: "#1769D6",
          50: "#EEF5FF",
          100: "#D9E8FF",
          200: "#B5D2FF",
          300: "#84B4FB",
          400: "#4C9AFF",
          500: "#1769D6",
          600: "#1258B8",
          700: "#0F4794",
          800: "#0D3770",
          900: "#0C2A5C",
        },
        // electric lime highlight
        lime: {
          DEFAULT: "#C6F432",
          300: "#DDFA80",
          400: "#D1F75A",
          500: "#C6F432",
          600: "#9BC41A",
          700: "#6F8E0E",
          800: "#4D6B00",
        },
        // deep navy used for "ink" panels in both themes
        ink: {
          DEFAULT: "#0A1730",
          800: "#0F1F3D",
          700: "#16294C",
          600: "#20365F",
        },
        bkash: "#E2136E",
      },
      fontFamily: {
        sans: ['"Bangla Digits"', "var(--font-jakarta)", "var(--font-hind)", "sans-serif"],
        bn: ['"Bangla Digits"', "var(--font-hind)", "sans-serif"],
        en: ['"Bangla Digits"', "var(--font-jakarta)", "sans-serif"],
        display: ['"Bangla Digits"', "var(--font-anek)", "var(--font-hind)", "sans-serif"],
        cond: ['"Bangla Digits"', "var(--font-barlow)", "var(--font-jakarta)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 30px -14px rgba(0, 0, 0, 0.25)",
        hard: "6px 6px 0 0 #C6F432",
        "hard-brand": "6px 6px 0 0 #1769D6",
        "hard-ink": "6px 6px 0 0 #0A1730",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        blink: "blink 1.6s steps(2, start) infinite",
        "wave-1": "wave 2.4s ease-in-out infinite",
        "wave-2": "wave 2.4s ease-in-out 0.25s infinite",
        "wave-3": "wave 2.4s ease-in-out 0.5s infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          to: { visibility: "hidden" },
        },
        wave: {
          "0%, 100%": { opacity: 0.25 },
          "50%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
