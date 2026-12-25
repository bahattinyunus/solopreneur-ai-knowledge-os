import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { Row } from "@/components/zehra/Row";
import { LoadFailed, RowsSkeleton } from "@/components/zehra/States";
import { getFaculty } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { useProgress } from "@/lib/progress";
import { countDoneIn } from "@/lib/progress-core";
import { useOp } from "@/lib/use-op";

export default function FacultyScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const progress = useProgress();
  const { data, loading, failed, retry } = useOp(() => getFaculty({ slug }), `faculty:${slug}`);
  const departments = data?.departments ?? [];

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: data?.faculty.title ?? "" }} />
      <FlatList
        data={departments}
        keyExtractor={(d) => d.slug}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[readable, { paddingBottom: insets.bottom + 32 }]}
        ListHeaderComponent={
          <View>
            {data ? <Text className="px-margin pb-inset pt-stack text-muted-foreground">{data.faculty.summary}</Text> : null}
            {loading && !data ? <RowsSkeleton /> : null}
            {failed ? <LoadFailed what="Bölümler" onRetry={retry} /> : null}
          </View>
        }
        renderItem={({ item, index }) => {
          const done = countDoneIn(progress, item.faculty, item.slug);
          return (
            <Row
              title={item.name}
              trailing={`${done} / ${item.lessons}`}
              accessibilityLabel={`${item.name}, ${item.lessons} dersten ${done} tamamlandı`}
              last={index === departments.length - 1}
              leading={
                <Image
                  source={item.image ? { uri: item.image } : undefined}
                  contentFit="cover"
                  transition={150}
                  accessible={false}
                  style={{ width: 44, height: 44, borderRadius: 10, backgroundColor: "#18202a" }}
                />
              }
              onPress={() => router.push({ pathname: "/bolum/[fakulte]/[bolum]", params: { fakulte: item.faculty, bolum: item.slug } })}
            />
          );
        }}
      />
    </View>
  );
}
