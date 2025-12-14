import { useTheme } from "@/contexts/ThemeContext";
import { Pressable, ScrollView, Text, View } from "react-native";
import ThemeToggleButton from "./ThemeToggleButton";

/**
 * 🎨 Démonstration 100% TAILWIND avec CSS Variables
 * Les couleurs changent automatiquement via vars() !
 * Plus besoin de dark: variants pour les couleurs custom !
 */
export default function TailwindThemeDemo() {
  const { colorScheme } = useTheme();
  const isDark = colorScheme === "dark";

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="p-6 gap-4">
        {/* Header */}
        <View>
          <Text className="text-3xl font-bold text-foreground mb-2">
            100% Tailwind CSS + vars() 🎨
          </Text>
          <Text className="text-base text-foreground-secondary">
            Rouge → Orange automatiquement !
          </Text>
        </View>

        {/* Bouton de thème */}
        <ThemeToggleButton />

        {/* Couleurs principales avec CSS Variables */}
        <View className="gap-3 mt-4">
          <Text className="text-xl font-semibold text-foreground">
            Couleurs principales (CSS Variables)
          </Text>

          {/* Primary - Rouge/Orange */}
          <Pressable className="bg-primary p-5 rounded-2xl">
            <Text className="text-white text-lg font-semibold">bg-primary</Text>
            <Text className="text-white/80 text-sm mt-1">
              🔴 Rouge (#dc2626) → 🟠 Orange (#ff6b35)
            </Text>
          </Pressable>

          {/* Secondary */}
          <View className="bg-secondary p-5 rounded-2xl">
            <Text className="text-white text-lg font-semibold">
              bg-secondary
            </Text>
            <Text className="text-white/80 text-sm mt-1">Violet adaptatif</Text>
          </View>

          {/* Accent */}
          <View className="bg-accent p-5 rounded-2xl">
            <Text className="text-white text-lg font-semibold">bg-accent</Text>
            <Text className="text-white/80 text-sm mt-1">Orange/Jaune</Text>
          </View>
        </View>

        {/* Surfaces */}
        <View className="gap-3 mt-4">
          <Text className="text-xl font-semibold text-foreground">
            Surfaces
          </Text>

          <View className="bg-surface p-5 rounded-2xl border border-border">
            <Text className="text-foreground text-base font-semibold">
              Surface avec bordure
            </Text>
            <Text className="text-foreground-secondary text-sm mt-1">
              Texte secondaire adaptatif
            </Text>
          </View>

          <View className="bg-surface-variant p-5 rounded-2xl">
            <Text className="text-foreground text-base font-semibold">
              Surface Variant
            </Text>
            <Text className="text-foreground-muted text-sm mt-1">
              Texte discret
            </Text>
          </View>
        </View>

        {/* Status colors avec CSS Variables */}
        <View className="gap-3 mt-4">
          <Text className="text-xl font-semibold text-foreground">
            Status Colors
          </Text>

          <View className="flex-row gap-2">
            <View className="flex-1 bg-success p-4 rounded-xl">
              <Text className="text-white font-semibold text-center">
                ✓ Succès
              </Text>
            </View>

            <View className="flex-1 bg-error p-4 rounded-xl">
              <Text className="text-white font-semibold text-center">
                ✗ Erreur
              </Text>
            </View>
          </View>

          <View className="flex-row gap-2">
            <View className="flex-1 bg-warning p-4 rounded-xl">
              <Text className="text-gray-900 font-semibold text-center">
                ⚠ Warning
              </Text>
            </View>

            <View className="flex-1 bg-info p-4 rounded-xl">
              <Text className="text-white font-semibold text-center">
                ⓘ Info
              </Text>
            </View>
          </View>
        </View>

        {/* Code example */}
        <View className="bg-surface p-4 rounded-xl border border-border mt-4">
          <Text className="text-primary font-semibold mb-2">
            💻 Code simplifié :
          </Text>
          <Text className="text-foreground text-xs font-mono">
            {
              '<View className="bg-primary">\n  <Text className="text-white">Change automatiquement !</Text>\n</View>'
            }
          </Text>
        </View>

        {/* Info */}
        <View className="bg-info/10 p-4 rounded-xl border border-info mt-2">
          <Text className="text-foreground text-sm">
            <Text className="font-bold">💡 Magic :</Text> Plus besoin de{" "}
            <Text className="font-mono">dark:</Text> variants !{"\n"}
            Les CSS variables changent automatiquement via vars().{"\n\n"}
            Mode actuel : {isDark ? "🌙 Sombre" : "☀️ Clair"}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
