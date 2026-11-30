import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050508",
        cyan: {
          DEFAULT: "#00D9FF",
        },
        azul: {
          DEFAULT: "#0EA5E9",
        },
        verde: {
          DEFAULT: "#22C55E",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s ease-out both",
        float: "float 6s ease-in-out infinite",
        drift: "drift 20s ease-in-out infinite",
        scan: "scan 3.2s ease-in-out infinite alternate",
        breathe: "breathe 3.5s ease-in-out infinite",
        "spin-slow": "spin 48s linear infinite",
        "spin-slower": "spin 80s linear infinite reverse",
        marquee: "marquee 38s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        scan: {
          "0%": { transform: "translateX(-40px)" },
          "100%": { transform: "translateX(40px)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-15px)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(4%, -6%) scale(1.08)" },
          "66%": { transform: "translate(-5%, 4%) scale(0.95)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
