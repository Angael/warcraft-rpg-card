import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { Stack, Text } from "@mantine/core";

interface AlchemyDescriptionTextProps {
  text: string;
  className?: string;
  shortcutAware?: boolean;
}

export function AlchemyDescriptionText({
  text,
  className,
  shortcutAware = false,
}: AlchemyDescriptionTextProps) {
  const lines = text.split("\n").filter((line) => line.trim());

  return (
    <Stack gap={6}>
      {lines.map((line, index) => (
        <Text key={`${index}-${line}`} size="sm" className={className}>
          {shortcutAware ? <ShortcutAwareText text={line} /> : line}
        </Text>
      ))}
    </Stack>
  );
}
