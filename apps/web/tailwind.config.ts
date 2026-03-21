import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        "surface-container": "#edeeef",
        outline: "#727783",
        secondary: {
          DEFAULT: "#006a6a",
          container: "#90efef",
          fixed: "#93f2f2",
          "fixed-dim": "#76d6d5",
          foreground: "hsl(var(--secondary-foreground))",
        },
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
        },
        "on-secondary-fixed-variant": "#004f4f",
        "surface-dim": "#d9dadb",
        "inverse-primary": "#a9c7ff",
        "primary-fixed": "#d6e3ff",
        "surface-variant": "#e1e3e4",
        "on-primary-fixed": "#001b3d",
        "on-background": "#191c1d",
        tertiary: {
          DEFAULT: "#00532d",
          container: "#006e3e",
          fixed: "#9af6b8",
          "fixed-dim": "#7ed99e",
        },
        "on-surface": "#191c1d",
        "on-tertiary": "#ffffff",
        "inverse-surface": "#2e3132",
        "on-secondary": "#ffffff",
        "primary-fixed-dim": "#a9c7ff",
        "on-tertiary-fixed-variant": "#00522d",
        "on-primary": "#ffffff",
        "on-primary-container": "#c8daff",
        "outline-variant": "#c2c6d4",
        "surface-container-lowest": "#ffffff",
        "surface-container-high": "#e7e8e9",
        "on-tertiary-fixed": "#00210f",
        "primary-container": "#005eb8",
        "surface-container-low": "#f3f4f5",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        "on-primary-fixed-variant": "#00468c",
        "on-surface-variant": "#424752",
        primary: {
          DEFAULT: "#00478d",
          foreground: "hsl(var(--primary-foreground))",
        },
        "surface-bright": "#f8f9fa",
        "on-secondary-fixed": "#002020",
        "surface-tint": "#005db6",
        "surface-container-highest": "#e1e3e4",
        "on-secondary-container": "#006e6e",
        "inverse-on-surface": "#f0f1f2",
        "on-tertiary-container": "#92edb0",
        surface: "#f8f9fa",
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
      fontFamily: {
        headline: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        label: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "1.5rem",
        full: "9999px",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
      },
      boxShadow: {
        custom: "0px 12px 32px rgba(0, 71, 141, 0.06)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
