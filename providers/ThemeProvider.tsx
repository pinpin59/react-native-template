import { themes } from "@/constants/color-theme";
import { useColorScheme } from "nativewind";
import React from "react";
import { View } from "react-native";

/**
 * ThemeProvider - Applique les CSS variables du thème actuel
 *
 * Ce composant utilise la méthode vars() de NativeWind pour appliquer
 * dynamiquement les CSS variables selon le thème (light/dark).
 *
 * Usage:
 * ```tsx
 * <ThemeProvider>
 *   <YourApp />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colorScheme } = useColorScheme();

  // Applique le thème via style prop - les CSS variables sont injectées ici
  return (
    <View style={themes[colorScheme ?? "light"]} className="flex-1">
      {children}
    </View>
  );
}
