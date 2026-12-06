/**
 * Why: one handbook path option or talent as a card: name, activation, effect chips (HANDBOOK_GRANTS)
 * and its text (ability-text index, link markup stripped like every ability card). With
 * `onToggle` it is a selectable choice in the pick dialog.
 * Use in: the class tab's path level and talent cards and the pick dialog.
 * Keep out: picking state (the dialog owns it) and rules.
 */
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { FormulaText } from "@/components/shared/FormulaText";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { Card, Chip, Group, Stack, Text, cx } from "@/ui";
import type { ReactNode } from "react";
import { ActivationBadge, OptionEffects } from "./OptionEffects";
import s from "./PathOptionCard.module.css";

export interface PathOptionCardProps {
  entryId: string;
  /** Grant choice picks (`character.grantChoices`) for the effect chips. */
  picks?: Readonly<Record<string, string>>;
  /** Selectable mode: the dialog's toggle. */
  selected?: boolean;
  onToggle?: () => void;
  /** Disables the toggle (choice already full). */
  toggleDisabled?: boolean;
  /** Extra content under the text (grant choice pickers). */
  footer?: ReactNode;
}

export function PathOptionCard({
  entryId,
  picks,
  selected,
  onToggle,
  toggleDisabled,
  footer,
}: PathOptionCardProps) {
  const entry = handbookAbility(entryId);
  const name = entry?.name ?? entryId;
  // A bare title with no text of its own ("+3 AGY") shows only its effect chips.
  const text =
    entry?.description && entry.description.trim() !== name.trim()
      ? entry.description
      : "";
  return (
    <Card
      surface="inset"
      padding="sm"
      className={cx(s.card, selected && s.selected)}
    >
      <Stack gap="xs">
        <Group justify="space-between" align="flex-start" wrap="nowrap">
          <Group gap={6} className={s.title}>
            <Text size="sm" weight="semibold">
              {name}
            </Text>
            <ActivationBadge entryId={entryId} />
          </Group>
          {onToggle ? (
            <Chip
              component="button"
              size="sm"
              tone="accent"
              active={Boolean(selected)}
              disabled={toggleDisabled && !selected}
              onClick={onToggle}
              aria-label={`${selected ? "Odznacz" : "Wybierz"}: ${name}`}
            >
              {selected ? "Wybrano" : "Wybierz"}
            </Chip>
          ) : null}
        </Group>
        <OptionEffects entryId={entryId} picks={picks} />
        {text ? (
          <Text size="sm" color="muted" className={s.text}>
            <FormulaText text={text} renderText={renderDamageTags} />
          </Text>
        ) : null}
        {footer}
      </Stack>
    </Card>
  );
}
