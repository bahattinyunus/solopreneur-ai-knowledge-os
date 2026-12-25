import { Stack, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useEffect, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { BrandMark } from "@/components/zehra/BrandMark";
import { Row } from "@/components/zehra/Row";
import { LoadFailed, RowsSkeleton } from "@/components/zehra/States";
import { TwoLights } from "@/components/zehra/TwoLights";
import { listFaculties, searchDepartments, type SearchDepartmentsOutput } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { useProgress } from "@/lib/progress";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";
import { useOp } from "@/lib/use-op";

type Found = SearchDepartmentsOutput["departments"][number];
type Item = { key: string; title: string; detail?: string; trailing?: string; open: () => void };

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const progress = useProgress();
  const faculties = useOp(listFaculties, "faculties");
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Found[] | null>(null);
  const [searchFailed, setSearchFailed] = useState(false);
  const term = query.trim();

  useEffect(() => {
    if (term.length < 2) {
      setFound(null);
      setSearchFailed(false);
      return;
    }
    let live = true;
    const timer = setTimeout(() => {
      searchDepartments({ q: term }).then(
        (out) => live && (setFound(out.departments), setSearchFailed(false)),
        () => live && setSearchFailed(true),
      );
    }, 250);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [term]);

  const searching = term.length >= 2;
  const items: Item[] = searching
    ? (found ?? []).map((d) => ({
        key: `${d.faculty}/${d.slug}`,
        title: d.name,
        detail: d.facultyTitle,
        open: () => router.push({ pathname: "/bolum/[fakulte]/[bolum]", params: { fakulte: d.faculty, bolum: d.slug } }),
      }))
    : (faculties.data?.faculties ?? []).map((f) => ({
        key: f.slug,
        title: f.title,
        trailing: `${f.departments}`,
        open: () => router.push({ pathname: "/fakulte/[slug]", params: { slug: f.slug } }),
      }));

  const doneCount = Object.keys(progress.done).length;
  const last = progress.last;

  const header = (
    <View>
      <View className="flex-row items-center gap-stack px-margin">
        <BrandMark size={30} />
        <Text className="font-display text-[20px] leading-[26px] tracking-[2px]">ZEHRA</Text>
      </View>

      <View className="mt-group gap-item px-margin">
        {last ? (
          <>
            <Text variant="caption" className="text-accent">Kaldığın yer</Text>
            <Text variant="display" accessibilityRole="header">{last.title}</Text>
            {last.context ? <Text variant="caption">{last.context}</Text> : null}
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push({ pathname: "/ders", params: { path: last.path } })}
              className="mt-stack min-h-[52px] flex-row items-center justify-center gap-stack rounded-control bg-primary px-inset active:opacity-80"
            >
              <Text variant="strong" className="text-primary-foreground">Derse dön</Text>
              <SymbolView {...symbolProps("arrow.right")} size={18} tintColor={colors.primaryForeground} />
            </Pressable>
          </>
        ) : (
          <>
            <Text variant="display" accessibilityRole="header">Bugün hangi alana adım atıyorsun?</Text>
            <Text className="text-muted-foreground">Bir bölüm seç; yedi kademelik yolu kendi hızında yürü.</Text>
          </>
        )}
        <View className="mt-stack flex-row items-center gap-item">
          <TwoLights />
          <Text variant="caption" style={{ fontVariant: ["tabular-nums"] }}>
            {doneCount > 0 ? `${doneCount} ders tamamlandı` : "Henüz tamamlanan ders yok"}
          </Text>
        </View>
      </View>

      <View className="mx-margin mt-group min-h-[48px] flex-row items-center gap-stack rounded-control bg-secondary px-item">
        <SymbolView {...symbolProps("magnifyingglass")} size={18} tintColor={colors.mutedForeground} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Bölüm ara"
          placeholderTextColor={colors.mutedForeground}
          accessibilityLabel="Bölüm ara"
          autoCorrect={false}
          returnKeyType="search"
          className="min-h-[48px] flex-1 font-body text-[17px] text-foreground"
        />
      </View>

      <Text variant="caption" className="mb-inline mt-group px-margin">
        {searching ? "Bölümler" : "Fakülteler ve birimler"}
      </Text>
      {!searching && faculties.loading && !faculties.data ? <RowsSkeleton /> : null}
      {!searching && faculties.failed ? <LoadFailed what="Fakülteler" onRetry={faculties.retry} /> : null}
      {searching && searchFailed ? <Text className="px-margin text-muted-foreground">Arama şu anda yapılamadı. Bağlantını kontrol et.</Text> : null}
      {searching && !searchFailed && found === null ? <RowsSkeleton rows={3} /> : null}
      {searching && found?.length === 0 ? <Text className="px-margin text-muted-foreground">“{term}” adında bir bölüm bulunamadı.</Text> : null}
    </View>
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"} className="bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <FlatList
        data={items}
        keyExtractor={(item) => item.key}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={header}
        contentContainerStyle={[readable, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 32 }]}
        renderItem={({ item, index }) => (
          <Row title={item.title} detail={item.detail} trailing={item.trailing} last={index === items.length - 1} onPress={item.open} />
        )}
      />
    </KeyboardAvoidingView>
  );
}
