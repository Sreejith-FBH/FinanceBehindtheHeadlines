import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B1426",        // Midnight Navy — base background
          navyLift: "#121D33",    // one step up — card/panel surfaces
          navyLift2: "#182541",   // two steps up — hover/active surfaces
          line: "#233052",        // hairline rules / borders
          paper: "#F8F8F5",       // Soft White — primary text
          slate: "#7A8594",       // Slate Gray — secondary/meta text
          gold: "#B8A27A",        // Sand Gold — primary accent
          goldBright: "#D9C89A",  // lifted gold — glow/highlight/hover
          goldDim: "#8C7B5A",     // dimmed gold — subtle borders, inactive
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-source-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "gold-glow":
          "radial-gradient(ellipse at center, rgba(217,200,154,0.18) 0%, rgba(217,200,154,0) 70%)",
        "navy-vignette":
          "radial-gradient(ellipse at center, #121D33 0%, #0B1426 75%)",
      },
      keyframes: {
        "blob-drift-1": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(30px, 20px) scale(1.08)" },
        },
        "blob-drift-2": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-24px, -16px) scale(1.05)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-22px)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
      animation: {
        "blob-drift-1": "blob-drift-1 14s ease-in-out infinite",
        "blob-drift-2": "blob-drift-2 18s ease-in-out infinite",
        float: "float 9s ease-in-out infinite",
        bob: "bob 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
