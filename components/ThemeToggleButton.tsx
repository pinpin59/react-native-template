import { useTheme } from "@/contexts/ThemeContext";
import { Pressable, Text, View } from "react-native";

export default function ThemeToggleButton() {
  const { theme, colorScheme, toggleTheme } = useTheme();

  const getIcon = () => {
    if (theme === "light") return "☀️";
    if (theme === "dark") return "🌙";
    return "🔄"; // auto
  };

  const getLabel = () => {
    if (theme === "light") return "Clair";
    if (theme === "dark") return "Sombre";
    return "Auto";
  };

  return (
    <Pressable
      onPress={toggleTheme}
      className={`px-4 py-3 rounded-xl flex-row items-center gap-2 ${
        colorScheme === "dark"
          ? "bg-slate-800 border-slate-700"
          : "bg-gray-100 border-gray-300"
      } border`}
    >
      <Text className="text-2xl">{getIcon()}</Text>
      <View>
        <Text
          className={`font-semibold ${
            colorScheme === "dark" ? "text-white" : "text-gray-900"
          }`}
        >
          Thème: {getLabel()}
        </Text>
        <Text
          className={`text-xs ${
            colorScheme === "dark" ? "text-gray-400" : "text-gray-600"
          }`}
        >
          Appuyez pour changer
        </Text>
      </View>
    </Pressable>
  );
}
