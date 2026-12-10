/**
 * Why: picks a race, origin, class or their ability asks for on the sheet ("od 8 poz."): waiting ones
 * and later-level ones that can still change. A pick is saved only with the button, because one that
 * belongs to character creation is final.
 * Use in: the class tab, under the bonuses of the entry.
 * Keep out: which choices are open or final (domain/character/grantPicks.ts).
 */
import { GrantChoicePicker } from "@/components/creation/GrantChoicePicker";
import type { ActiveChoice } from "@/domain/engine/handbookGrants";
import { Button, Card, Group, Stack, Text } from "@/ui";
import { useState } from "react";

export interface StartingChoicesProps {
  title: string;
  choices: readonly ActiveChoice[];
  onSave: (key: string, optionId: string) => void;
}

export function StartingChoices({
  title,
  choices,
  onSave,
}: StartingChoicesProps) {
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  if (choices.length === 0) return null;
  const pending = choices.some(({ pick }) => pick === undefined);
  const changed = choices.flatMap(({ key, pick }) => {
    const draft = drafts[key];
    return draft && draft !== pick ? [[key, draft] as const] : [];
  });
  return (
    <Card surface="inset" padding="sm" data-testid="starting-choices">
      <Stack gap="sm">
        <Group gap={8}>
          <Text size="sm" weight="semibold">
            {title}
          </Text>
          {pending ? (
            <Text size="xs" weight="semibold" color="warning">
              czeka na wybór
            </Text>
          ) : null}
        </Group>
        {choices.map((choice) => (
          <GrantChoicePicker
            key={choice.key}
            choice={choice}
            value={drafts[choice.key] ?? choice.pick}
            onChange={(key, optionId) =>
              setDrafts((current) => ({ ...current, [key]: optionId }))
            }
          />
        ))}
        {changed.length > 0 ? (
          <Group justify="flex-end" gap="sm">
            <Button size="xs" variant="default" onClick={() => setDrafts({})}>
              Anuluj
            </Button>
            <Button
              size="xs"
              onClick={() => {
                for (const [key, optionId] of changed) onSave(key, optionId);
                setDrafts({});
              }}
            >
              Zapisz wybór
            </Button>
          </Group>
        ) : null}
      </Stack>
    </Card>
  );
}
