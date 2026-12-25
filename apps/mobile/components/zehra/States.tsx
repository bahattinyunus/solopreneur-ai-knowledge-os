import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";

/** Rows in the shape of a list that is still on its way. */
export function RowsSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <View className="gap-item px-margin pt-item" accessibilityLabel="Yükleniyor">
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} className="h-[52px] rounded-control bg-muted" style={{ opacity: 1 - i * 0.12 }} />
      ))}
    </View>
  );
}

export function LoadFailed({ what, onRetry }: { what: string; onRetry: () => void }) {
  return (
    <View className="items-start gap-item px-margin pt-group">
      <Text>{what} şu anda yüklenemedi. Bağlantını kontrol edip yeniden dene.</Text>
      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        className="min-h-[44px] justify-center rounded-control bg-secondary px-inset active:opacity-70"
      >
        <Text variant="strong" className="text-primary">Yeniden dene</Text>
      </Pressable>
    </View>
  );
}
