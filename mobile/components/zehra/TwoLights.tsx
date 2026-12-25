import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";

import { useThemeColors } from "@/lib/theme";

/** The app's own rule: gold running into water green. With `value` it is a progress bar on a quiet track. */
export function TwoLights({ value, label }: { value?: number; label?: string }) {
  const colors = useThemeColors();
  const gradient = (
    <LinearGradient
      colors={[colors.primary, colors.accent]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{ height: "100%", width: "100%", borderRadius: 2 }}
    />
  );
  if (value === undefined) return <View style={{ height: 2, width: 72 }}>{gradient}</View>;
  const share = Math.max(0, Math.min(1, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(share * 100) }}
      className="h-[4px] overflow-hidden rounded-full bg-secondary"
    >
      <View style={{ height: "100%", width: `${share * 100}%` }}>{gradient}</View>
    </View>
  );
}
