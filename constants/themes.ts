import { DarkTheme, DefaultTheme } from "@react-navigation/native";

/**
 * 🎨 PALETTE DE COULEURS PERSONNALISÉES
 * Définissez ici TOUTES vos couleurs pour les thèmes clair et sombre
 * Changez ces valeurs pour personnaliser votre app !
 */
export const colors = {
  light: {
    // Couleurs principales - PERSONNALISEZ ICI !
    primary: "#dc2626", // 🔴 Rouge vif (au lieu de bleu)
    secondary: "#8b5cf6", // Violet
    accent: "#f59e0b", // Orange accent

    // Backgrounds
    background: "#ffffff", // Fond principal
    surface: "#f3f4f6", // Cartes, surfaces
    surfaceVariant: "#e5e7eb", // Surface alternative

    // Textes
    text: "#1f2937", // Texte principal
    textSecondary: "#6b7280", // Texte secondaire
    textMuted: "#9ca3af", // Texte discret

    // Bordures & Dividers
    border: "#e5e7eb",
    divider: "#d1d5db",

    // Status colors
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
  },
  dark: {
    // Couleurs principales - PERSONNALISEZ ICI !
    primary: "#ff6b35", // 🟠 Orange spécial pour le dark mode !
    secondary: "#a78bfa", // Violet clair
    accent: "#fbbf24", // Jaune accent

    // Backgrounds
    background: "#0f172a", // Fond principal sombre
    surface: "#1e293b", // Cartes, surfaces
    surfaceVariant: "#334155", // Surface alternative

    // Textes
    text: "#f1f5f9", // Texte principal
    textSecondary: "#94a3b8", // Texte secondaire
    textMuted: "#64748b", // Texte discret

    // Bordures & Dividers
    border: "#334155",
    divider: "#475569",

    // Status colors
    success: "#34d399",
    warning: "#fbbf24",
    error: "#f87171",
    info: "#60a5fa",
  },
};

// Thèmes pour React Navigation (synchronisés avec colors)
export const CustomLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.light.primary,
    background: colors.light.background,
    card: colors.light.surface,
    text: colors.light.text,
    border: colors.light.border,
    notification: colors.light.error,
  },
};

export const CustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.dark.primary,
    background: colors.dark.background,
    card: colors.dark.surface,
    text: colors.dark.text,
    border: colors.dark.border,
    notification: colors.dark.error,
  },
};
