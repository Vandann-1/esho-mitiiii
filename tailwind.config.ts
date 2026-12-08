import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blushbg: "#FFF7FA",
        softpink: "#FCE4EC",
        babypink: "#F6C9D5",
        rose: "#E99AAF",
        cream: "#FFF9F0",
        brown: "#795548",
        darktext: "#49353C",
        white: "#FFFFFF",
      },
      fontFamily: {
        heading: ["var(--font-fredoka)", "sans-serif"],
        body: ["var(--font-nunito)", "sans-serif"],
        letter: ["var(--font-playfair)", "serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      boxShadow: {
        kawaii: "0 14px 38px -12px rgba(233, 154, 175, 0.38)",
        card: "0 10px 30px -10px rgba(73, 53, 60, 0.12)",
        paper: "0 1px 0 #FFFFFF inset, 0 20px 44px -18px rgba(121, 85, 72, 0.28)",
        polaroid: "0 12px 28px -8px rgba(73, 53, 60, 0.18)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(1.5deg)" },
        },
        gentleBounce: {
          "0%, 100%": { transform: "translateY(0px) scale(1)" },
          "50%": { transform: "translateY(-6px) scale(1.015)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        cloudDrift: {
          "0%, 100%": { transform: "translateX(0px)" },
          "50%": { transform: "translateX(14px)" },
        },
        petalFall: {
          "0%": { transform: "translate3d(0, -8vh, 0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.65" },
          "90%": { opacity: "0.55" },
          "100%": { transform: "translate3d(70px, 108vh, 0) rotate(320deg)", opacity: "0" },
        },
      },
      animation: {
        "float-slow": "floatSlow 4.5s ease-in-out infinite",
        "gentle-bounce": "gentleBounce 3.2s ease-in-out infinite",
        twinkle: "twinkle 2.8s ease-in-out infinite",
        "cloud-drift": "cloudDrift 9s ease-in-out infinite",
        "petal-fall": "petalFall 14s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
