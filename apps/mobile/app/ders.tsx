import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useEffect, useMemo } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { Markdown } from "@/components/zehra/Markdown";
import { LoadFailed } from "@/components/zehra/States";
import { getLesson } from "@/lib/api.gen";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { parseMarkdown } from "@/lib/markdown";
import { recordVisit, toggleLessonDone, useProgress } from "@/lib/progress";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";
import { useOp } from "@/lib/use-op";

export default function LessonScreen() {
  const { path } = useLocalSearchParams<{ path: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const progress = useProgress();
  const { data, loading, failed, retry } = useOp(() => getLesson({ path }), `lesson:${path}`);
  const finished = Boolean(progress.done[path]);

  // The lesson's own first heading repeats the title the screen already shows.
  const blocks = useMemo(() => {
    const all = data ? parseMarkdown(data.markdown) : [];
    // Headings already carry their own space, so the lesson's divider lines are left out.
    const body = all.filter((b) => b.type !== "rule");
    return body[0]?.type === "heading" && body[0].level === 1 ? body.slice(1) : body;
  }, [data]);

  useEffect(() => {
    if (data) recordVisit({ path: data.path, title: data.title, context: data.deptName });
  }, [data]);

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: data?.deptName ?? "" }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[readable, { paddingHorizontal: 20, paddingTop: 8, paddingBottom: insets.bottom + 32 }]}
      >
        {loading && !data ? (
          <View className="gap-item pt-item" accessibilityLabel="Ders yükleniyor">
            <View className="h-[34px] w-4/5 rounded-control bg-muted" />
            <View className="h-[18px] rounded-control bg-muted" />
            <View className="h-[18px] rounded-control bg-muted" />
            <View className="h-[18px] w-2/3 rounded-control bg-muted" />
          </View>
        ) : null}
        {failed ? <LoadFailed what="Ders" onRetry={retry} /> : null}
        {data ? (
          <>
            <Text variant="display" accessibilityRole="header" className="mb-inset">{data.title}</Text>
            <Markdown blocks={blocks} />

            <View className="mt-pause gap-item">
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: finished }}
                onPress={() => {
                  if (finished) tick();
                  else success();
                  toggleLessonDone(data.path);
                }}
                className={`min-h-[52px] flex-row items-center justify-center gap-stack rounded-control px-inset active:opacity-80 ${finished ? "bg-secondary" : "bg-primary"}`}
              >
                <SymbolView
                  {...symbolProps(finished ? "checkmark.circle.fill" : "checkmark")}
                  size={20}
                  tintColor={finished ? colors.primary : colors.primaryForeground}
                />
                <Text variant="strong" className={finished ? "text-foreground" : "text-primary-foreground"}>
                  {finished ? "Tamamlandı" : "Dersi tamamladım"}
                </Text>
              </Pressable>
              {finished && data.nextPath ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.replace({ pathname: "/ders", params: { path: data.nextPath ?? "" } })}
                  className="min-h-[52px] justify-center rounded-control bg-primary px-inset py-stack active:opacity-80"
                >
                  <Text variant="caption" className="text-primary-foreground">Sıradaki ders</Text>
                  <Text variant="strong" className="text-primary-foreground">{data.nextTitle}</Text>
                </Pressable>
              ) : null}
              {finished && !data.nextPath ? (
                <Text variant="strong" className="text-accent">Bu bölümün son dersini de bitirdin.</Text>
              ) : null}
            </View>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}
