import { vars } from "nativewind";

/**
 * 🎨 Thèmes avec variables CSS pour NativeWind
 * Les couleurs changent automatiquement avec le thème !
 */
export const themes = {
  light: vars({
    // Couleurs principales
    "--color-primary": "#dc2626", // 🔴 Rouge
    "--color-secondary": "#8b5cf6", // Violet
    "--color-accent": "#f59e0b", // Orange

    // Backgrounds
    "--color-background": "#ffffff",
    "--color-surface": "#f3f4f6",
    "--color-surface-variant": "#e5e7eb",

    // Textes
    "--color-foreground": "#1f2937",
    "--color-foreground-secondary": "#6b7280",
    "--color-foreground-muted": "#9ca3af",

    // Bordures
    "--color-border": "#e5e7eb",
    "--color-divider": "#d1d5db",

    // Status
    "--color-success": "#10b981",
    "--color-warning": "#f59e0b",
    "--color-error": "#ef4444",
    "--color-info": "#3b82f6",
  }),

  dark: vars({
    // Couleurs principales
    "--color-primary": "#ff6b35", // 🟠 Orange
    "--color-secondary": "#a78bfa", // Violet clair
    "--color-accent": "#fbbf24", // Jaune

    // Backgrounds
    "--color-background": "#0f172a",
    "--color-surface": "#1e293b",
    "--color-surface-variant": "#334155",

    // Textes
    "--color-foreground": "#f1f5f9",
    "--color-foreground-secondary": "#94a3b8",
    "--color-foreground-muted": "#64748b",

    // Bordures
    "--color-border": "#334155",
    "--color-divider": "#475569",

    // Status
    "--color-success": "#34d399",
    "--color-warning": "#fbbf24",
    "--color-error": "#f87171",
    "--color-info": "#60a5fa",
  }),
};
