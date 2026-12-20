import { AbilityCard } from "@/components/abilities/AbilityCard";
import { isSpellAbility } from "@/components/abilities/abilitySpellStats";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import type { ResolvedAbility } from "@/domain/abilities/handbookAbilities";
import type { FormulaValues } from "@/lib/formula";
import { Stack, Text } from "@/ui";
import { memo, useMemo } from "react";
import s from "./AbilityList.module.css";

export interface AbilityListItem {
  key: string;
  index: number;
  ability: ResolvedAbility;
  /** A custom ability (no catalog entry). */
  isCustom?: boolean;
  /** Granted by a race/class/path and not bought: no remove action. */
  grantedOnly?: boolean;
  /** Engine view (#35): effective name, mechanics, modifications, legacy mark. */
  derived?: DerivedAbilityView;
}

export interface AbilityListGroup {
  key: string;
  label?: string;
  items: AbilityListItem[];
}

interface AbilityListProps {
  groups: AbilityListGroup[];
  mode?: "manage" | "battle";
  /** Manage view: cards flow down the columns without row gaps (one long list). */
  packed?: boolean;
  onEdit?: (index: number) => void;
  /** Override the character's formula values (stories). */
  values?: FormulaValues | null;
  /** Off for another player's abilities: notes are then only shown. */
  notesEditable?: boolean;
  /** The open character's own abilities: active ones get a "Użyj" button. */
  usable?: boolean;
}

/** Spell cards in a grid, then the passive inscriptions under them. */
function AbilityGroupItems({
  items,
  battle,
  packed,
  onEdit,
  values,
  notesEditable,
  usable,
}: {
  items: AbilityListItem[];
  battle: boolean;
  packed: boolean;
  onEdit?: (index: number) => void;
  values?: FormulaValues | null;
  notesEditable: boolean;
  usable: boolean;
}) {
  const [spells, passives] = useMemo(() => {
    const spell = (item: AbilityListItem) =>
      isSpellAbility(
        item.ability.description,
        item.ability.isPassive,
        item.derived,
        item.isCustom,
      );
    return [items.filter(spell), items.filter((item) => !spell(item))];
  }, [items]);
  const card = (item: AbilityListItem) => (
    <AbilityCard
      key={item.key}
      abilityIndex={item.index}
      ability={item.ability}
      derived={item.derived}
      readOnly={battle || item.index < 0}
      noteEditable={notesEditable}
      isCustom={item.isCustom}
      grantedOnly={item.grantedOnly}
      onEdit={onEdit}
      variant={battle ? "battle" : "default"}
      values={values}
      usable={usable}
    />
  );
  return (
    <>
      {spells.length ? (
        <div className={battle ? s.stack : packed ? s.packed : s.grid}>
          {spells.map(card)}
        </div>
      ) : null}
      {passives.length ? (
        <div
          className={battle ? s.stack : packed ? s.packedPassives : s.passives}
        >
          {passives.map(card)}
        </div>
      ) : null}
    </>
  );
}

export const AbilityList = memo(function AbilityList({
  groups,
  mode = "manage",
  packed = false,
  onEdit,
  values,
  notesEditable = true,
  usable = false,
}: AbilityListProps) {
  const isBattleMode = mode === "battle";

  if (groups.every((group) => group.items.length === 0)) {
    return (
      <Text
        size="sm"
        color="muted"
        align="center"
        style={{ paddingBlock: "var(--sp-md)" }}
      >
        Brak zdolności.
      </Text>
    );
  }

  return (
    <Stack gap={isBattleMode ? "md" : "lg"}>
      {groups.map((group) => {
        if (group.items.length === 0) return null;
        return (
          <Stack key={group.key} gap="xs">
            {group.label ? (
              <Text
                weight="bold"
                size={isBattleMode ? "sm" : "lg"}
                color="muted"
                align={isBattleMode ? "left" : "center"}
                style={{
                  marginTop: isBattleMode ? 0 : "var(--sp-md)",
                  letterSpacing: "0.05em",
                }}
              >
                {group.label}
              </Text>
            ) : null}

            <AbilityGroupItems
              items={group.items}
              battle={isBattleMode}
              packed={packed}
              onEdit={onEdit}
              values={values}
              notesEditable={notesEditable}
              usable={usable}
            />
          </Stack>
        );
      })}
    </Stack>
  );
});
