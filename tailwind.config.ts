import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep Space Background
        background: "#10131d",
        foreground: "#ffffff",
        // Cyber Green Neon
        primary: {
          DEFAULT: "#39ff14",
          foreground: "#000000",
          glow: "rgba(57, 255, 20, 0.35)",
        },
        // Slate Blue Accent
        secondary: {
          DEFAULT: "#b9c7df",
          foreground: "#10131d",
        },
        // Tonal Layering (Surface Containers)
        surface: {
          low: "#161b27",
          medium: "#1d2331",
          high: "#252c3c",
          highest: "#2d3548",
        },
        card: {
          DEFAULT: "#161b27",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "#2d3548",
          foreground: "#b9c7df",
        },
        accent: {
          DEFAULT: "#1d2331",
          foreground: "#39ff14",
        },
        border: "rgba(185, 199, 223, 0.1)", // Subtle ghost border
        input: "rgba(185, 199, 223, 0.2)",
        ring: "#39ff14",
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
      },
      fontFamily: {
        sans: ["Inter", "var(--font-inter)", "ui-sans-serif", "system-ui"],
        display: ["Space Grotesk", "var(--font-space-grotesk)", "sans-serif"],
        mono: ["JetBrains Mono", "var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-glow": "linear-gradient(135deg, #39ff14 0%, #1e830a 100%)",
        "immersive-radial": "radial-gradient(circle at 0% 0%, rgba(57, 255, 20, 0.03) 0%, transparent 40%)",
      },
      boxShadow: {
        "neon-glow": "0 0 20px rgba(57, 255, 20, 0.25)",
        "logo-glow": "0 0 15px rgba(57, 255, 20, 0.5)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { boxShadow: "0 0 0px rgba(57, 255, 20, 0)" },
          "50%": { boxShadow: "0 0 20px rgba(57, 255, 20, 0.5)" },
        },
      },
      animation: {
        breathe: "breathe 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
