import { Image } from "expo-image";
import { memo } from "react";
import { Text as RNText, View } from "react-native";

import { Text } from "@/components/ui/Text";
import type { Block, Span } from "@/lib/markdown";

function Spans({ spans }: { spans: Span[] }) {
  return (
    <>
      {spans.map((s, i) => (
        <RNText
          key={i}
          className={s.code ? "text-accent" : s.bold ? "font-strong" : undefined}
          style={s.italic ? { fontStyle: "italic" } : undefined}
        >
          {s.text}
        </RNText>
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "heading":
      return block.level <= 2 ? (
        <Text variant="title" accessibilityRole="header" className="mt-group"><Spans spans={block.spans} /></Text>
      ) : (
        <Text variant="strong" accessibilityRole="header" className="mt-item text-primary"><Spans spans={block.spans} /></Text>
      );
    case "para":
      return <Text><Spans spans={block.spans} /></Text>;
    case "quote":
      return (
        <View className="border-l-2 border-accent pl-inset">
          <Text className="text-muted-foreground"><Spans spans={block.spans} /></Text>
        </View>
      );
    case "list":
      return (
        <View className="gap-stack">
          {block.items.map((item, i) => (
            <View key={i} className="flex-row gap-stack">
              <Text className="w-[22px] text-primary" style={{ fontVariant: ["tabular-nums"] }}>
                {block.ordered ? `${i + 1}.` : "•"}
              </Text>
              <Text className="flex-1"><Spans spans={item} /></Text>
            </View>
          ))}
        </View>
      );
    case "code":
      return (
        <View className="rounded-control bg-card p-inset">
          <RNText className="text-[13px] leading-[19px] text-foreground" style={{ fontFamily: "monospace" }}>{block.text}</RNText>
        </View>
      );
    case "image":
      return (
        <Image
          source={{ uri: block.src }}
          accessibilityLabel={block.alt}
          contentFit="cover"
          transition={200}
          style={{ width: "100%", aspectRatio: 16 / 9, borderRadius: 12 }}
        />
      );
    case "table":
      // A table reads as a list on a phone: the first cell names the row, the others follow under their headings.
      return (
        <View className="rounded-control bg-card px-inset">
          {block.rows.map((row, r) => (
            <View key={r} className={`gap-inline py-item ${r < block.rows.length - 1 ? "border-b-hairline border-border" : ""}`}>
              <Text variant="strong"><Spans spans={row[0] ?? []} /></Text>
              {row.slice(1).map((cell, c) => (
                <Text key={c} className="text-[15px] leading-[22px]">
                  <RNText className="text-muted-foreground">{block.head[c + 1] ? `${block.head[c + 1]}: ` : ""}</RNText>
                  <Spans spans={cell} />
                </Text>
              ))}
            </View>
          ))}
        </View>
      );
    case "rule":
      return <View className="my-stack h-hairline bg-border" />;
  }
}

export const Markdown = memo(function Markdown({ blocks }: { blocks: Block[] }) {
  return (
    <View className="gap-inset">
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </View>
  );
});
