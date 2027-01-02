import type { Config } from "tailwindcss";

// Apple-inspired monochrome binary design system (#000000 & #f5f5f7) with a single refined blue accent.
// Existing semantic token names (charcoal, cream, rust, sage) are mapped to the new monochrome + blue palette
// so every product page, guide and calculator adopts the redesign consistently.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: { DEFAULT: "#000000", deep: "#0a0a0b", ink: "#161617" },
        cream: { DEFAULT: "#f5f5f7", light: "#ffffff" },
        // Single interactive accent: refined Apple blue (#0071e3 buttons, #0066cc text on light, #2997ff on dark)
        rust: { DEFAULT: "#2997ff", dark: "#0071e3", deeper: "#005bb5", light: "#2997ff" },
        // Neutral monochrome secondary tones
        sage: { DEFAULT: "#86868b", dark: "#515154", light: "#e8e8ed" },
        steel: "#86868b",
        chain: "#a1a1a6",
        apple: {
          black: "#000000",
          surface: "#161617",
          card: "#1c1c1e",
          light: "#f5f5f7",
          ink: "#1d1d1f",
          muted: "#6e6e73",
          mutedDark: "#a1a1a6",
          blue: "#0071e3",
          blueHover: "#0077ed",
          blueDark: "#2997ff",
          blueLight: "#0066cc",
        },
      },
      fontFamily: {
        display: ['"Inter Variable"', "-apple-system", "BlinkMacSystemFont", '"SF Pro Display"', '"Helvetica Neue"', "system-ui", "sans-serif"],
        slab: ['"Inter Variable"', "-apple-system", "BlinkMacSystemFont", '"SF Pro Text"', '"Helvetica Neue"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "-apple-system", "BlinkMacSystemFont", '"SF Pro Text"', '"Helvetica Neue"', "system-ui", "sans-serif"],
      },
      maxWidth: { site: "76rem" },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
