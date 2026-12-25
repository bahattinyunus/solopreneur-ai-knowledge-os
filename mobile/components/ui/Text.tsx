import { Text as RNText, type TextProps as RNTextProps } from "react-native";

import { cn } from "@/lib/utils";

interface TextProps extends RNTextProps {
  variant?: "default" | "display" | "title" | "strong" | "caption";
}

// Sizes in px: rem-based utilities render smaller on the phone than in Quick view.
const variantStyles = {
  default: "font-body text-[17px] leading-[25px] text-foreground",
  display: "font-display text-[30px] leading-[36px] text-foreground",
  title: "font-display text-[22px] leading-[28px] text-foreground",
  strong: "font-strong text-[17px] leading-[24px] text-foreground",
  caption: "font-body text-[13px] leading-[18px] text-muted-foreground",
};

export function Text({ variant = "default", className, ...props }: TextProps) {
  return <RNText className={cn(variantStyles[variant], className)} {...props} />;
}
