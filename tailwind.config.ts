import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ["Quicksand", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          light: "hsl(var(--primary-light))",
          glow: "hsl(var(--primary-glow))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          light: "hsl(var(--secondary-light))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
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
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        brand: {
          yellow: "hsl(var(--brand-yellow))",
          "yellow-light": "hsl(var(--brand-yellow-light))",
          green: "hsl(var(--brand-green))",
          "green-light": "hsl(var(--brand-green-light))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
        "3xl": "calc(var(--radius) + 16px)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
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
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        // Bubble-style drifting motion used for decorative elements
        "bubble-float": {
          // Starts around bottom-left and moves to top-right, crossing centre
          "0%": { transform: "translate3d(-20%, 110%, 0)" },
          "25%": { transform: "translate3d(10%, 60%, 0)" },
          "50%": { transform: "translate3d(40%, 30%, 0)" },
          "75%": { transform: "translate3d(80%, 10%, 0)" },
          "100%": { transform: "translate3d(120%, -20%, 0)" },
        },
        "bubble-drift": {
          // Starts near top-right and sweeps down-left across viewport
          "0%": { transform: "translate3d(120%, -10%, 0)" },
          "25%": { transform: "translate3d(80%, 20%, 0)" },
          "50%": { transform: "translate3d(50%, 50%, 0)" },
          "75%": { transform: "translate3d(20%, 80%, 0)" },
          "100%": { transform: "translate3d(-20%, 110%, 0)" },
        },
        "bubble-rotate": {
          // Gentle bobbing + rotation around mid-screen
          "0%": { transform: "translate3d(0, 0, 0) rotate(-4deg)" },
          "25%": { transform: "translate3d(4%, -6%, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(-4%, -10%, 0) rotate(4deg)" },
          "75%": { transform: "translate3d(2%, -4%, 0) rotate(1deg)" },
          "100%": { transform: "translate3d(0, 0, 0) rotate(-4deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "scale-in": "scale-in 0.3s ease-out forwards",
        "bubble-float": "bubble-float 4.5s ease-in-out infinite",
        "bubble-drift": "bubble-drift 4s ease-in-out infinite",
        "bubble-rotate": "bubble-rotate 5.5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
