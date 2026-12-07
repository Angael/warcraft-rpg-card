/**
 * Why: an ability the rules took away (a path that drops it or refunds its book) stays in the save,
 * so it says it is lost and what took it, in plain text: there are no tooltips on touch.
 * Use in: AbilityCard, AbilityDetail. Keep out: deciding what is lost (domain/engine/derive.ts).
 */
import { Badge, Group, Text } from "@/ui";
import { Ban } from "lucide-react";

export function LostNotice({
  sources,
}: {
  /** What took it, as labels ("Ścieżka: …"). */
  sources: readonly string[];
}) {
  if (!sources.length) return null;
  return (
    <Group gap="xs">
      <Badge variant="light" tone="danger" leftSection={<Ban size={12} />}>
        Utracona
      </Badge>
      <Text as="span" size="sm" color="muted">
        Odbiera ją: {sources.join(", ")}
      </Text>
    </Group>
  );
}
