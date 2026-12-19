/** Inline equipment switch shared by backpack text and weapon descriptions. */
import { targetsFor } from "@/domain/character/backpackBonuses";
import type { BackpackToken } from "@/lib/backpackNotes";
import { useCharacterStore } from "@/store/characterStore";
import { PlainButton, Popover, Stack, Switch, Text } from "@/ui";
import { Check, ChevronDown, Pencil } from "lucide-react";
import s from "./EquipmentBonus.module.css";
const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

export function EquipmentBonus({
  weaponIndex,
  readOnly,
  bonus,
  edit,
}: {
  bonus: Extract<BackpackToken, { kind: "bonus" }>;
  edit?: () => void;
  weaponIndex?: number;
  readOnly?: boolean;
}) {
  const { token: stat, amount, label } = bonus;
  const modifier = targetsFor(bonus).length > 0;
  const enabled = useCharacterStore(
    ({ character }) =>
      (weaponIndex === undefined
        ? character.equipment
        : character.weapons[weaponIndex]
      )?.enabledBonuses?.includes(bonus.start) ?? false,
  );
  const setBonus = useCharacterStore((state) => state.setBackpackBonus);
  const phrase =
    stat === "all"
      ? "wszystkich cech"
      : stat === "speed"
        ? "szybkości"
        : stat === "criticalChance"
          ? "szansy na trafienie krytyczne"
          : null;
  const entry = `${signed(amount)} ${phrase ? `do ${phrase}` : stat}`;
  const what =
    stat === "all"
      ? "wszystkich 9 cech"
      : stat === "criticalChance"
        ? "szansy na krytyk"
        : (phrase ?? `aktualnej wartości ${stat}`);
  const action =
    amount < 0
      ? `Odejmij ${-amount} od ${what}`
      : `Dolicz ${amount} do ${what}`;
  const status = !modifier
    ? "tylko notatka"
    : enabled
      ? "włączony"
      : "wyłączony";
  if (readOnly)
    return (
      <span
        className={s.badge}
        data-active={enabled || undefined}
        aria-label={`${entry}, ${status}`}
      >
        {enabled && <Check size={13} aria-hidden />}
        {entry}
      </span>
    );
  return (
    <Popover
      width={292}
      title={phrase ? label : `${label} · ${entry}`}
      trigger={
        <PlainButton
          className={s.badge}
          data-active={enabled || undefined}
          aria-label={`${entry}, ${status}`}
        >
          {enabled && <Check size={13} strokeWidth={3} aria-hidden />}
          {entry}
          <ChevronDown size={12} aria-hidden />
        </PlainButton>
      }
    >
      {(close) => (
        <Stack gap="sm">
          {modifier ? (
            <Switch
              checked={enabled}
              onChange={(event) =>
                setBonus(bonus.start, event.currentTarget.checked, weaponIndex)
              }
              label={action}
            />
          ) : (
            <Text size="sm">Tylko notatka</Text>
          )}
          {edit && (
            <PlainButton
              className={s.edit}
              onClick={() => {
                close();
                edit();
              }}
            >
              <Pencil size={13} aria-hidden />
              Edytuj wpis w plecaku
            </PlainButton>
          )}
        </Stack>
      )}
    </Popover>
  );
}
