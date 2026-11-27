/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        /* "Grid Intelligence" palette — deep night grid + voltage cyan + agent amber */
        ink: { DEFAULT: "#05080f", 2: "#080d18" },
        panel: { DEFAULT: "#0c1322", 2: "#111b2f" },
        line: { DEFAULT: "#1a2640", 2: "#2a3b5e" },
        fg: "#eef3fb",
        body: "#b3c0d6",
        muted: "#7d8ba5",
        faint: "#46526b",
        volt: { DEFAULT: "#22d3ee", soft: "#67e8f9", deep: "#0891b2" },
        current: "#3b82f6",
        agent: "#fbbf24",
        accent: {
          50: "#0a2230",
          100: "#123a4c",
          600: "#22d3ee",
          700: "#67e8f9"
        }
      },
      fontFamily: {
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      boxShadow: {
        soft: "0 0 0 1px rgba(34, 211, 238, 0.05), 0 24px 60px -24px rgba(0, 0, 0, 0.7)",
        glow: "0 0 0 1px rgba(34, 211, 238, 0.35), 0 0 32px -4px rgba(34, 211, 238, 0.45)"
      }
    }
  },
  plugins: []
};
