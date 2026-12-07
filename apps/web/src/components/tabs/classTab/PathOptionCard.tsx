/**
 * Why: one handbook path option or talent as a card: name, effect chips (HANDBOOK_GRANTS) and what
 * it does (its prose, its quest's task and reward). One that is itself an ability with stats shows
 * them in the ability card on hovering its name. With `onToggle` it is a selectable choice in the
 * pick dialog.
 * Use in: the class tab's path level and talent cards and the pick dialog.
 * Keep out: picking state (the dialog owns it) and rules.
 */
import { AbilityQuest } from "@/components/abilities/AbilityQuest";
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { splitAbilityText } from "@/components/abilities/abilityText";
import { FormulaText } from "@/components/shared/FormulaText";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { handbookGrantsFor } from "@/domain/engine/handbookGrants";
import { Card, Chip, Group, Stack, Text, cx } from "@/ui";
import type { ReactNode } from "react";
import { AbilityTooltip, OptionEffects } from "./OptionEffects";
import s from "./PathOptionCard.module.css";

export interface PathOptionCardProps {
  entryId: string;
  alternative?: boolean;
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

/** An option that is just another entry's ability ("„Mobilność (pasywna)”", a Mage talent) is shown as it. */
const describedBy = (entryId: string): string => {
  const entry = handbookAbility(entryId);
  const [grant, ...rest] = handbookGrantsFor(entryId);
  if (!entry || grant?.kind !== "ability" || rest.length > 0) return entryId;
  const ownText = entry.description
    .replace(/[„”]|\([^()]*\)/g, "")
    .replace(entry.name, "")
    .trim();
  return !ownText && handbookAbility(grant.abilityId)?.name === entry.name
    ? grant.abilityId
    : entryId;
};

export function PathOptionCard({
  entryId,
  alternative,
  picks,
  selected,
  onToggle,
  toggleDisabled,
  footer,
}: PathOptionCardProps) {
  const shownId = describedBy(entryId);
  const entry = handbookAbility(shownId);
  const name = entry?.name ?? entryId;
  // A bare title with no text of its own ("+3 AGY") shows only its effect chips.
  const { prose, stats } = splitAbilityText(entry?.description ?? "");
  const text = prose !== name.trim() ? prose : "";
  const title = (
    <Text
      size="sm"
      weight="semibold"
      className={cx(s.title, stats.length > 0 && s.hoverable)}
      tabIndex={stats.length > 0 ? 0 : undefined}
    >
      {name}
    </Text>
  );
  return (
    <Card
      surface="inset"
      padding="sm"
      className={cx(s.card, selected && s.selected)}
    >
      <Stack gap="xs">
        <Group justify="space-between" align="flex-start" wrap="nowrap">
          {stats.length > 0 ? (
            <AbilityTooltip abilityId={shownId}>{title}</AbilityTooltip>
          ) : (
            title
          )}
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
        <OptionEffects
          entryId={shownId}
          picks={picks}
          alternative={alternative}
        />
        {!alternative && text ? (
          <Text size="sm" color="muted" className={s.text}>
            <FormulaText text={text} renderText={renderDamageTags} />
          </Text>
        ) : null}
        {!alternative && entry?.quest ? (
          <AbilityQuest quest={entry.quest} />
        ) : null}
        {footer}
      </Stack>
    </Card>
  );
}
