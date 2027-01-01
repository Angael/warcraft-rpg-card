/**
 * Why: an ability the rules took away (a path that drops it or refunds its book) stays in the save,
 * so it says it is lost and what took it, in plain text: there are no tooltips on touch.
 * An ability bought from a circle that has closed since (another talent was picked) stays too: nothing in the rules takes
 * it away, so that is said as a plain fact.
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

export function ClosedCircleNotice({ circle }: { circle: string }) {
  return (
    <Text size="sm" color="muted">
      {circle} tej księgi jest dla tej postaci zamknięty. Graj tą zdolnością
      tylko za zgodą mistrza gry.
    </Text>
  );
}
