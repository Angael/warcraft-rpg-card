/**
 * Why: the level-up pick dialog for a handbook path level or talent level: choose N of its
 * options (handbook text and grant chips per option), then the grant choice picks the chosen
 * options need ("+2 do wybranej Cechy", "Do wyboru: …"). A bottom Sheet on touch layouts, a
 * centered Dialog on desktop.
 * Use in: the class tab (path levels, talents).
 * Keep out: saving (the caller gets the picks in `onSubmit`) and rules.
 */
import { walkCharacter } from "@/domain/character/grantPicks";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { Character } from "@/types/character";
import { Button, Dialog, Group, Select, Sheet, Stack, Text } from "@/ui";
import { useState } from "react";
import { PathOptionCard } from "./PathOptionCard";
import { pickSlotsOf } from "./grantSummary";

export interface PathDecisionModalProps {
  onClose: () => void;
  /** Removes the saved pick; shown only when there is one to remove. */
  onClear?: () => void;
  title: string;
  /** "Wybierz 1 z 4" etc.; defaults from `choose`. */
  prompt?: string;
  optionIds: readonly string[];
  /** How many options to pick. */
  choose: number;
  /** All options are granted by the path level. Only their grant choices are editable. */
  fixedOptions?: boolean;
  /** Path option ids offered at a talent level represent only their alternative effects. */
  talentLevel?: boolean;
  initialSelected?: readonly string[];
  /** Current `character.grantChoices`. */
  initialPicks?: Readonly<Record<string, string>>;
  /** The character as saving these picks would leave it: decides which grant choices are open. */
  draftCharacter: (
    selected: readonly string[],
    picks: Readonly<Record<string, string>>,
  ) => Character;
  onSubmit: (selected: string[], picks: Record<string, string>) => void;
}

/** Mount it only while open (state starts from the current picks). */
export function PathDecisionModal({
  onClose,
  onClear,
  title,
  prompt,
  optionIds,
  choose,
  fixedOptions,
  talentLevel,
  initialSelected = [],
  initialPicks = {},
  draftCharacter,
  onSubmit,
}: PathDecisionModalProps) {
  const isMobile = useMediaQuery("(max-width: 992px)");
  const [selected, setSelected] = useState<string[]>([...initialSelected]);
  const [picks, setPicks] = useState<Record<string, string>>({
    ...initialPicks,
  });

  const toggle = (optionId: string) =>
    setSelected((current) =>
      current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : choose === 1
          ? [optionId]
          : current.length < choose
            ? [...current, optionId]
            : current,
    );

  const isAlternative = (id: string) =>
    Boolean(talentLevel && id.startsWith("pathOption:"));
  // Options and picks made here count at once, so a choice that depends on them shows live.
  const draftPicks = Object.fromEntries(
    Object.entries(picks).filter(([key]) => {
      const entryId = key.split("/")[0]!;
      return selected.includes(entryId) || !optionIds.includes(entryId);
    }),
  );
  const draft = walkCharacter(draftCharacter(selected, draftPicks));
  const slots = selected.flatMap((id) =>
    pickSlotsOf(draft, id, isAlternative(id)),
  );
  const canSubmit =
    selected.length === choose &&
    slots.every((slot) => Boolean(picks[slot.key]));

  const submit = () => {
    if (!canSubmit) return;
    const keys = new Set(slots.map((slot) => slot.key));
    onSubmit(
      selected,
      Object.fromEntries(
        Object.entries(picks).filter(([key]) => keys.has(key)),
      ),
    );
  };

  const defaultPrompt = fixedOptions
    ? "Uzupełnij wybory dla tego poziomu."
    : choose === optionIds.length
      ? "Otrzymujesz wszystkie poniższe opcje."
      : `Wybierz ${choose} z ${optionIds.length}.`;
  const body = (
    <Stack gap="md">
      <Text size="sm" weight="semibold">
        {prompt ?? defaultPrompt}
      </Text>
      <Stack gap="sm">
        {optionIds.map((optionId) => {
          const isSelected = selected.includes(optionId);
          const alternative = isAlternative(optionId);
          const optionSlots = isSelected
            ? pickSlotsOf(draft, optionId, alternative)
            : [];
          return (
            <PathOptionCard
              key={optionId}
              entryId={optionId}
              picks={picks}
              selected={!fixedOptions && isSelected}
              alternative={alternative}
              onToggle={fixedOptions ? undefined : () => toggle(optionId)}
              toggleDisabled={choose > 1 && selected.length >= choose}
              footer={
                optionSlots.length > 0 ? (
                  <Group gap="sm" align="flex-end">
                    {optionSlots.map((slot) => (
                      <Select
                        key={slot.key}
                        label={slot.label}
                        size="sm"
                        options={[
                          { value: "", label: "Wybierz…", disabled: true },
                          ...slot.options,
                        ]}
                        value={picks[slot.key] ?? ""}
                        onChange={(value) =>
                          setPicks((current) => ({
                            ...current,
                            [slot.key]: value,
                          }))
                        }
                      />
                    ))}
                  </Group>
                ) : null
              }
            />
          );
        })}
      </Stack>
      <Group justify="flex-end" gap="sm">
        {onClear ? (
          <Button
            variant="subtle"
            tone="danger"
            onClick={onClear}
            style={{ marginRight: "auto" }}
          >
            Wyczyść wybór
          </Button>
        ) : null}
        <Button variant="default" onClick={onClose}>
          Anuluj
        </Button>
        <Button disabled={!canSubmit} onClick={submit}>
          Zapisz wybór
        </Button>
      </Group>
    </Stack>
  );

  return isMobile ? (
    <Sheet opened onClose={onClose} title={title}>
      {body}
    </Sheet>
  ) : (
    <Dialog opened onClose={onClose} title={title} size="lg">
      {body}
    </Dialog>
  );
}
