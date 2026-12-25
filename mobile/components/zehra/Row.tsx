import { SymbolView } from "expo-symbols";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

type RowProps = {
  title: string;
  detail?: string;
  trailing?: string;
  leading?: ReactNode;
  last?: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
};

/** One line of a list: the whole row is the target, with a hairline that starts at the text. */
export function Row({ title, detail, trailing, leading, last, onPress, accessibilityLabel }: RowProps) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? [title, detail, trailing].filter(Boolean).join(", ")}
      onPress={onPress}
      className="flex-row items-center gap-item px-margin active:bg-secondary"
    >
      {leading}
      <View className={`min-h-[60px] flex-1 flex-row items-center gap-item py-item ${last ? "" : "border-b-hairline border-border"}`}>
        <View className="flex-1">
          <Text variant="strong">{title}</Text>
          {detail ? <Text variant="caption" className="mt-[2px]">{detail}</Text> : null}
        </View>
        {trailing ? <Text variant="caption" style={{ fontVariant: ["tabular-nums"] }}>{trailing}</Text> : null}
        <SymbolView {...symbolProps("chevron.right")} size={16} tintColor={colors.mutedForeground} />
      </View>
    </Pressable>
  );
}
