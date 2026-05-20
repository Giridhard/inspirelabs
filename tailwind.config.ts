import type { Config } from "tailwindcss";

/**
 * Design tokens — measured directly from Figma via get_design_context.
 * No guesses. No Tailwind defaults for size/spacing values that affect visual fidelity.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./providers/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Page surface — warm near-white from Figma
        canvas: {
          DEFAULT: "#FAF7F2",
          soft: "#F5F1E9",
          line: "#E8E2D4",
        },
        // Ink / dark text — exact Figma hex
        ink: {
          DEFAULT: "#10110d",  // measured: headings, primary text, button bg
          soft: "#191f2e",     // measured: body text (slate-blue-ink)
          mute: "#656a77",     // measured: portfolio card eyebrow gray
          line: "#D9D4C7",
        },
        // Accent — exact Figma orange
        accent: {
          DEFAULT: "#da7539",
          deep: "#c4621f",
        },
        // Dark / footer
        night: {
          DEFAULT: "#0E1530",
          deep: "#0A1028",
          line: "#1F2845",
          mute: "#8089A2",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      // Custom font sizes matching Figma exactly. Number = px, second arg = line-height.
      fontSize: {
        // mono eyebrows — 14px / 1.5 (JetBrains Mono Regular)
        eyebrow: ["14px", { lineHeight: "1.5", letterSpacing: "0" }],
        // body — 16px / 1.5 (Nunito Sans Regular)
        body: ["16px", { lineHeight: "1.5", letterSpacing: "0" }],
        // button — 16px / 1.25
        button: ["16px", { lineHeight: "1.25", letterSpacing: "0" }],
        // h4 — 20-24px (used in cards, sub-headings)
        h4: ["20px", { lineHeight: "1.25", letterSpacing: "-0.005em", fontWeight: "800" }],
        // h3 — 32px (sub-section headings)
        h3: ["32px", { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "800" }],
        // h2 — 40px (section headings)
        h2: ["40px", { lineHeight: "1.14", letterSpacing: "-0.015em", fontWeight: "800" }],
        // h1 — 48px (hero) — matched to Figma exactly
        h1: ["48px", { lineHeight: "1.14", letterSpacing: "-0.015em", fontWeight: "800" }],
      },
      maxWidth: {
        // Container: 1440 - (96*2) = 1248
        page: "1248px",
        // Full container with padding included
        frame: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
