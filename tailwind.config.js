/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // 🎨 CSS VARIABLES - Couleurs dynamiques avec vars()
        // Les couleurs changent automatiquement selon le thème appliqué
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-accent)",

        // Backgrounds
        background: "var(--color-background)",

        // Surfaces
        surface: "var(--color-surface)",
        "surface-variant": "var(--color-surface-variant)",

        // Textes
        foreground: "var(--color-foreground)",
        "foreground-secondary": "var(--color-foreground-secondary)",
        "foreground-muted": "var(--color-foreground-muted)",

        // Bordures et diviseurs
        border: "var(--color-border)",
        divider: "var(--color-divider)",

        // Status colors
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error: "var(--color-error)",
        info: "var(--color-info)",
      },
    },
  },
  plugins: [],
};
