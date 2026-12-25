/**
 * Why: one thing an item does for the character, as a switch. Off and on take the same space, so a click
 * moves nothing.
 * Use in: `SwitchChip` for worn armour; `GearBonus` for a bonus written in a description (inline in GearRow's text, WeaponsTile).
 */
import { gearModifierId, targetsFor } from "@/domain/character/gearEffects";
import type { BackpackToken } from "@/lib/backpackNotes";
import { signed, withMinus } from "@/lib/signed";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { GearItem } from "@/types/schemas";
import { PlainButton, Tooltip } from "@/ui";
import s from "./GearBonus.module.css";

export type WrittenBonus = Extract<BackpackToken, { kind: "bonus" }>;

export function SwitchChip({
  label,
  enabled,
  onToggle,
  inline = false,
}: {
  label: string;
  enabled: boolean;
  /** Inside a line of text: no taller than the line. */
  inline?: boolean;
  /** Missing = read only. */
  onToggle?: () => void;
}) {
  const content = (
    <>
      <span className={s.track} aria-hidden />
      {label}
    </>
  );
  if (!onToggle)
    return (
      <span
        className={s.badge}
        data-active={enabled || undefined}
        data-inline={inline || undefined}
      >
        {content}
      </span>
    );
  return (
    <PlainButton
      className={s.badge}
      data-active={enabled || undefined}
      data-inline={inline || undefined}
      aria-pressed={enabled}
      onClick={onToggle}
    >
      {content}
    </PlainButton>
  );
}

export function GearBonus({
  item,
  bonus,
  readOnly = false,
  inline = false,
}: {
  item: GearItem;
  bonus: WrittenBonus;
  readOnly?: boolean;
  inline?: boolean;
}) {
  const setGearBonus = useCharacterStore((state) => state.setGearBonus);
  const { equipmentEffects } = useDerivedCharacter();
  // Another player's item (PartySheetDialog) may share its id with one of the open character's.
  const isOwn = useCharacterStore((state) =>
    state.character.gear.includes(item),
  );
  const enabled = item.enabledBonuses?.includes(bonus.start) ?? false;
  const source = item.notes.slice(bonus.start, bonus.end);
  if (!targetsFor(bonus).length) return <span>{source}</span>;

  // A formula that depends on other items is only final in the engine.
  const id = gearModifierId(item.id, bonus.start);
  const amount =
    (isOwn &&
      bonus.formula &&
      equipmentEffects.find((effect) => effect.id.startsWith(id))?.amount) ||
    bonus.amount;
  const chip = (
    <SwitchChip
      label={
        bonus.formula && Number.isFinite(amount)
          ? source.replace(bonus.formula, signed(amount))
          : source
      }
      enabled={enabled}
      inline={inline}
      onToggle={
        readOnly
          ? undefined
          : () => setGearBonus(item.id, bonus.start, !enabled)
      }
    />
  );
  return bonus.formula ? (
    <Tooltip label={`${bonus.formula} = ${withMinus(amount)}`}>{chip}</Tooltip>
  ) : (
    chip
  );
}
