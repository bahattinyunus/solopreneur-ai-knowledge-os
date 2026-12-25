import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { LoadFailed, RowsSkeleton } from "@/components/zehra/States";
import { TwoLights } from "@/components/zehra/TwoLights";
import { getDepartment } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { useProgress } from "@/lib/progress";
import { nextUnfinished } from "@/lib/progress-core";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";
import { useOp } from "@/lib/use-op";

export default function DepartmentScreen() {
  const { fakulte, bolum } = useLocalSearchParams<{ fakulte: string; bolum: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const progress = useProgress();
  const { data, loading, failed, retry } = useOp(() => getDepartment({ faculty: fakulte, dept: bolum }), `dept:${fakulte}/${bolum}`);
  const lessons = data?.lessons ?? [];
  const done = lessons.filter((l) => progress.done[l.path]).length;
  const next = nextUnfinished(progress, lessons.map((l) => l.path));
  const open = (path: string) => router.push({ pathname: "/ders", params: { path } });

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: "" }} />
      <FlatList
        data={lessons}
        keyExtractor={(l) => l.path}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[readable, { paddingBottom: insets.bottom + 32 }]}
        ListHeaderComponent={
          <View>
            {data?.department.image ? (
              <Image
                source={{ uri: data.department.image }}
                contentFit="cover"
                transition={200}
                accessible={false}
                style={{ width: "100%", aspectRatio: 2, borderBottomWidth: 1, borderColor: "rgba(241,235,222,0.1)" }}
              />
            ) : null}
            {data ? (
              <View className="gap-item px-margin pb-inset pt-inset">
                <Text variant="caption" className="text-accent">{data.department.facultyTitle}</Text>
                <Text variant="display" accessibilityRole="header">{data.department.name}</Text>
                <TwoLights value={lessons.length ? done / lessons.length : 0} label="Bölüm ilerlemesi" />
                <Text variant="caption" style={{ fontVariant: ["tabular-nums"] }}>
                  {lessons.length} dersten {done} tamamlandı
                </Text>
                {next ? (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => open(next)}
                    className="mt-stack min-h-[52px] items-center justify-center rounded-control bg-primary px-inset active:opacity-80"
                  >
                    <Text variant="strong" className="text-primary-foreground">{done > 0 ? "Sıradaki derse geç" : "İlk derse başla"}</Text>
                  </Pressable>
                ) : lessons.length ? (
                  <Text variant="strong" className="mt-stack text-accent">Bu bölümün bütün derslerini tamamladın.</Text>
                ) : null}
              </View>
            ) : null}
            {loading && !data ? <RowsSkeleton /> : null}
            {failed ? <LoadFailed what="Dersler" onRetry={retry} /> : null}
          </View>
        }
        renderItem={({ item, index }) => {
          const finished = Boolean(progress.done[item.path]);
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Kademe ${item.tier}, ${item.title}${finished ? ", tamamlandı" : ""}`}
              onPress={() => open(item.path)}
              className="flex-row items-center gap-item px-margin active:bg-secondary"
            >
              <SymbolView
                {...symbolProps(finished ? "checkmark.circle.fill" : "circle")}
                size={24}
                tintColor={finished ? colors.primary : colors.border}
              />
              <View className={`min-h-[64px] flex-1 justify-center py-item ${index < lessons.length - 1 ? "border-b-hairline border-border" : ""}`}>
                <Text variant="caption" style={{ fontVariant: ["tabular-nums"] }}>{item.tier} · {item.tierLabel}</Text>
                <Text variant="strong" className={finished ? "text-muted-foreground" : undefined}>{item.title}</Text>
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
}
