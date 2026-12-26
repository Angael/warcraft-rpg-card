/**
 * What a new companion is asked for before it gets a card: the player's own creature its basic numbers, a bone mount
 * whose bones it is. The rest is changed on the card (StatEditor, IdentityFields).
 * Used by CompanionBoard; nothing is saved before „Dodaj”.
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  companionView,
  createCompanionBlock,
} from "@/domain/companions/companionStats";
import type {
  Companion,
  CompanionBlock,
  CompanionStatKey,
} from "@/types/companions";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";
import { Button, SimpleGrid, Stack, Tabs, Text, TextInput } from "@/ui";
import { useState } from "react";
import { IdentityFields } from "./IdentityFields";

type Field = readonly [CompanionStatKey, string, string?];

const BASIC: readonly Field[] = [
  ["health", "Życie", "20 + 1/2 SPT"],
  ["armor", "Pancerz", "2"],
  ["move", "Ruch", "7 j."],
  ["attack", "Atak podstawowy", "1d6+2, 45%"],
];
const CHANCES: readonly Field[] = [
  ["dodge", "Unik"],
  ["parry", "Parada"],
  ["endurance", "Wytrzymałość"],
  ["focus", "Koncentracja"],
  ["perception", "Spostrzegawczość"],
  ["stealth", "Ukrycie"],
];

/** Empty fields are not values. */
const filled = <K extends string>(record: Partial<Record<K, string>>) =>
  Object.fromEntries(
    Object.entries<string | undefined>(record).flatMap(([key, value]) =>
      value?.trim() ? [[key, value.trim()]] : [],
    ),
  ) as Partial<Record<K, string>>;

export function CompanionCreateDialog({
  companion,
  onClose,
  onSave,
}: {
  companion: Companion;
  onClose: () => void;
  onSave: (companion: Companion) => void;
}) {
  const [draft, setDraft] = useState(companion);
  const change = (next: Partial<Companion>) => setDraft({ ...draft, ...next });
  const block = draft.block ?? createCompanionBlock();
  const changeBlock = (next: Partial<CompanionBlock>) =>
    change({ block: { ...block, ...next } });

  const fields = (list: readonly Field[]) => (
    <SimpleGrid minColWidth={220} spacing="sm">
      {list.map(([key, label, placeholder]) => (
        <TextInput
          key={key}
          label={label}
          placeholder={placeholder}
          value={block.stats[key] ?? ""}
          onChange={(event) =>
            changeBlock({
              stats: { ...block.stats, [key]: event.currentTarget.value },
            })
          }
        />
      ))}
    </SimpleGrid>
  );
  const identity = <IdentityFields companion={draft} onChange={change} />;

  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size={draft.block ? "md" : "sm"}
      title={
        draft.block
          ? draft.kind === "mount"
            ? "Własny wierzchowiec"
            : "Własna istota"
          : companionView(companion).name
      }
      footer={
        <>
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button
            onClick={() =>
              onSave({
                ...draft,
                name: draft.name.trim(),
                ...(draft.block && {
                  block: {
                    ...block,
                    stats: filled(block.stats),
                    characteristics: filled(block.characteristics),
                  },
                }),
              })
            }
          >
            Dodaj
          </Button>
        </>
      }
    >
      {draft.block ? (
        <Tabs
          aria-label="Co opisać"
          tabs={[
            {
              value: "basic",
              label: "Podstawowe",
              content: (
                <Stack gap="md">
                  {identity}
                  {fields(BASIC)}
                  <Text size="sm" color="muted">
                    Wystarczy imię. Resztę dopiszesz też później, na karcie.
                  </Text>
                </Stack>
              ),
            },
            { value: "chances", label: "Szanse", content: fields(CHANCES) },
            {
              value: "characteristics",
              label: "Cechy",
              content: (
                <SimpleGrid minColWidth={140} spacing="sm">
                  {CHARACTERISTICS.map((stat) => (
                    <TextInput
                      key={stat}
                      label={stat}
                      aria-label={CHARACTERISTIC_NAMES[stat]}
                      value={block.characteristics[stat] ?? ""}
                      onChange={(event) =>
                        changeBlock({
                          characteristics: {
                            ...block.characteristics,
                            [stat]: event.currentTarget.value,
                          },
                        })
                      }
                    />
                  ))}
                </SimpleGrid>
              ),
            },
          ]}
        />
      ) : (
        identity
      )}
    </ResponsiveDialog>
  );
}
