import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF7F2",
          200: "#F2EDE3",
          300: "#E8E0D0",
        },
        ink: {
          50: "#F5F2EC",
          400: "#7A6F60",
          600: "#4A4137",
          800: "#2A241D",
          900: "#1C1813",
        },
        terracotta: {
          300: "#E6A48A",
          400: "#D88E70",
          500: "#C97B5E",
          600: "#B0654A",
          700: "#8E4F38",
        },
        sage: {
          200: "#D8DDD0",
          400: "#A8B097",
          600: "#7B8569",
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
