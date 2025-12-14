import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme as useNativeWindColorScheme } from "nativewind";
import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "auto";
type ColorScheme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  colorScheme: ColorScheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colorScheme: nativeWindColorScheme, setColorScheme } =
    useNativeWindColorScheme();
  const [theme, setThemeState] = useState<Theme>("auto");

  // Charger le thème sauvegardé au démarrage
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("app-theme");
        if (savedTheme) {
          const loadedTheme = savedTheme as Theme;
          setThemeState(loadedTheme);
          // Appliquer immédiatement le thème à NativeWind
          if (loadedTheme !== "auto") {
            setColorScheme(loadedTheme);
          }
        }
      } catch (error) {
        console.error("Error loading theme:", error);
      }
    };
    loadTheme();
  }, [setColorScheme]);

  const setTheme = async (newTheme: Theme) => {
    try {
      await AsyncStorage.setItem("app-theme", newTheme);
      setThemeState(newTheme);

      // Mettre à jour NativeWind immédiatement
      if (newTheme === "auto") {
        setColorScheme("system");
      } else {
        setColorScheme(newTheme);
      }
    } catch (error) {
      console.error("Error saving theme:", error);
    }
  };

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else if (theme === "dark") {
      setTheme("auto");
    } else {
      setTheme("light");
    }
  };

  // Utiliser le colorScheme de NativeWind
  const colorScheme: ColorScheme = nativeWindColorScheme ?? "light";

  return (
    <ThemeContext.Provider
      value={{ theme, colorScheme, setTheme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
