/**
 * Why: one handbook path option or talent as a card: name, its effects (HANDBOOK_GRANTS) and what
 * it does (its prose, its quest's task and reward). One that is itself an ability with stats shows
 * them in the ability card on hovering its name. With `onToggle` it is a selectable choice in the
 * pick dialog.
 * Use in: the class tab's path level and talent cards and the pick dialog.
 * Keep out: picking state (the dialog owns it) and rules.
 */
import { AbilityProse } from "@/components/abilities/AbilityProse";
import { AbilityQuest } from "@/components/abilities/AbilityQuest";
import { ManualMark } from "@/components/abilities/ManualMark";
import { SheetQuestTracker } from "@/components/abilities/QuestTracker";
import {
  repeatsName,
  splitAbilityText,
} from "@/components/abilities/abilityText";
import { changedWords, reword } from "@/domain/abilities/changedText";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { handbookGrantsFor } from "@/domain/engine/handbookGrants";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Card, Group, PlainButton, Stack, Text, cx } from "@/ui";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { AbilityTooltip, OptionEffects } from "./OptionEffects";
import s from "./PathOptionCard.module.css";

export interface PathOptionCardProps {
  entryId: string;
  alternative?: boolean;
  /** Grant choice picks (`character.grantChoices`) for the effect list. */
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
export const describedBy = (entryId: string): string => {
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

/** The name the option card shows for an entry (see `describedBy`). */
export const pathOptionName = (entryId: string): string =>
  handbookAbility(describedBy(entryId))?.name ?? entryId;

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
  // Only an option the character has is among its quests.
  const derived = useDerivedCharacter();
  const { quests, missingGear } = derived;
  const quest = quests[shownId];
  const name = entry?.name ?? entryId;
  // A bare title with no text of its own ("+3 AGY") shows only its effect chips.
  const { prose, stats } = splitAbilityText(
    reword(entry?.description ?? "", changedWords(derived, shownId)),
  );
  const text = repeatsName(prose, name) ? "" : prose;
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
            <PlainButton
              className={s.pick}
              aria-pressed={Boolean(selected)}
              disabled={toggleDisabled && !selected}
              onClick={onToggle}
              aria-label={`${selected ? "Odznacz" : "Wybierz"}: ${name}`}
            >
              <span className={s.pickBox} aria-hidden="true">
                {selected ? <Check size={12} strokeWidth={3} /> : null}
              </span>
              {selected ? "Wybrano" : "Wybierz"}
            </PlainButton>
          ) : null}
        </Group>
        <ManualMark missingGear={missingGear[shownId]} entryId={shownId} />
        {/* What a quest gives counts only once it is done; until then its text says it. */}
        {entry?.quest && !quest?.done ? null : (
          <OptionEffects
            entryId={shownId}
            picks={picks}
            alternative={alternative}
          />
        )}
        {!alternative && (text || entry?.tables) ? (
          <Text as="div" size="sm" color="muted">
            <AbilityProse text={text} tables={entry?.tables} />
          </Text>
        ) : null}
        {!alternative && entry?.quest ? (
          <AbilityQuest quest={entry.quest}>
            {quest && !onToggle ? (
              // This is the class tab itself: the choice waits right here, so there is nowhere to send the player.
              <SheetQuestTracker
                questId={shownId}
                state={{ ...quest, rewardWaits: false }}
              />
            ) : null}
          </AbilityQuest>
        ) : null}
        {footer}
      </Stack>
    </Card>
  );
}
