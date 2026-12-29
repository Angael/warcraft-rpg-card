/**
 * Why: in a fight, every weapon and every worn item with a written effect at once: name, damage with the
 * character's numbers, special rules. Nothing to edit; that is the inventory's job.
 * Use in: BattleTab. `WeaponRack` is the list alone, for any character (PartySheetDialog).
 */
import { GearBonus } from "@/components/equipment/GearBonus";
import { GEAR_TYPE_INFO, gearIcon } from "@/components/equipment/gearTypes";
import {
  FormulaBreakdown,
  FormulaText,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import { isBattleGear, isWeapon } from "@/domain/character/gear";
import { inUse } from "@/domain/character/gearFacts";
import { deriveCharacter, sourceLabel } from "@/domain/engine/characterDerived";
import { equipmentResult, parseBackpackNotes } from "@/lib/backpackNotes";
import type { FormulaValues } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import type { GearItem } from "@/types/schemas";
import { Text, Tooltip, UiTile } from "@/ui";
import { Sword } from "lucide-react";
import s from "./WeaponsTile.module.css";

/** What is worth a look in a fight, weapons first. */
export const battleGear = (gear: readonly GearItem[]) =>
  gear
    .filter(isBattleGear)
    .sort((a, b) => Number(isWeapon(b.type)) - Number(isWeapon(a.type)));

export function WeaponRack({
  character,
  gear,
  values,
}: {
  character: Character;
  gear: readonly GearItem[];
  values: FormulaValues | null;
}) {
  const { derivedStats, modifierLabels } = deriveCharacter(character);
  return (
    <ul className={s.rack}>
      {gear.map((item) => {
        const { label } = GEAR_TYPE_INFO[item.type];
        const Icon = gearIcon(item);
        const damage = isWeapon(item.type) && item.damage?.trim();
        const basic =
          item.type === "melee"
            ? derivedStats.meleeDamage
            : item.type === "ranged"
              ? derivedStats.shotDamage
              : null;
        const bonuses = [
          ...(basic?.bonus.parts ?? []),
          ...(inUse(item) && item.enchanted
            ? derivedStats.enchantedDamage.bonus.parts
            : []),
        ];
        return (
          <li key={item.id} className={s.weapon}>
            <span className={s.icon} aria-hidden>
              <Icon size={18} />
            </span>
            <div className={s.head}>
              <span className={s.name}>
                {item.name.trim() || label}
                {item.count !== 1 ? <small> ×{item.count}</small> : null}
              </span>
              {item.type === "other" ? null : (
                <span className={s.kind}>{label}</span>
              )}
            </div>
            {damage ? (
              <span className={s.damage}>
                <small>Obrażenia</small>
                <span>
                  <FormulaText text={damage} standalone values={values} />
                  {bonuses.length ? (
                    <Tooltip
                      label={bonuses
                        .map(
                          (p) =>
                            `${sourceLabel(p.sourceId, modifierLabels)} +${p.amount}`,
                        )
                        .join(", ")}
                    >
                      <Text as="span" color="info">
                        {" "}
                        +{bonuses.reduce((sum, p) => sum + p.amount, 0)}
                      </Text>
                    </Tooltip>
                  ) : null}
                </span>
              </span>
            ) : null}
            {item.notes.trim() ? (
              <Text as="div" size="sm" color="secondary" className={s.notes}>
                {renderNotes(item, values)}
              </Text>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function WeaponsTile() {
  const values = useFormulaValues();
  const character = useCharacterStore((state) => state.character);
  const shown = battleGear(character.gear);

  return (
    <UiTile
      title="Uzbrojenie"
      titleIcon={<Sword size={18} />}
      collapsible={false}
    >
      {shown.length === 0 ? (
        <Text size="sm" color="muted">
          Nie masz broni w plecaku.
        </Text>
      ) : (
        <WeaponRack character={character} gear={shown} values={values} />
      )}
    </UiTile>
  );
}

// Distinguish effect names from paragraphs without modifying the saved source.
function prose(text: string, offset: number) {
  return text
    .split(
      /(^[^\n.!?]{2,62}?(?= [–—-] )|^(?:Efekt(?: aktywny)?|Aktywne|Pasywny efekt|Aktywny efekt):)/gmu,
    )
    .map((part, i) =>
      i % 2 ? <strong key={`${offset}:${i}`}>{part}</strong> : part,
    );
}

function renderNotes(
  item: GearItem,
  values: ReturnType<typeof useFormulaValues>,
) {
  const { notes } = item;
  const pieces = [];
  let cursor = 0;
  for (const token of parseBackpackNotes(notes, values)) {
    if (token.kind === "weight") continue;
    pieces.push(prose(notes.slice(cursor, token.start), cursor));
    if (token.kind === "bonus")
      pieces.push(
        <GearBonus key={token.start} item={item} bonus={token} readOnly />,
      );
    else
      pieces.push(
        <Tooltip
          key={token.start}
          content={<FormulaBreakdown segment={token.segment} />}
        >
          <span className={s.formula}>{equipmentResult(token.segment)}</span>
        </Tooltip>,
      );
    cursor = token.end;
  }
  pieces.push(prose(notes.slice(cursor), cursor));
  return pieces;
}
