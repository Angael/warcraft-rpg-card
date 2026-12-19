/**
 * Why: every weapon at once, readable without clicking through tabs: name, damage and its special rules. The
 * pencil on a weapon opens its form.
 * Use in: EquipmentTab, BattleTab (`readOnly`: no adding or editing in a fight).
 */
import { EquipmentBonus } from "@/components/equipment/EquipmentBonus";
import {
  FormulaBreakdown,
  FormulaText,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import { equipmentResult, parseBackpackNotes } from "@/lib/backpackNotes";
import { useCharacterStore } from "@/store/characterStore";
import type { Weapon } from "@/types/schemas";
import { Button, IconButton, Text, Tooltip, UiTile } from "@/ui";
import {
  Bomb,
  BowArrow,
  Package2,
  Pencil,
  Plus,
  Shield,
  Sword,
} from "lucide-react";
import { useState } from "react";
import { WeaponEditorDialog } from "./WeaponEditorDialog";
import s from "./WeaponsTile.module.css";
import { WEAPON_TYPE_LABELS } from "./weaponTypes";

const emptyWeapon = (): Weapon => ({
  name: "",
  type: "melee",
  damage: "",
  hitModifier: 0,
  count: 1,
  weight: 1,
  notes: "",
});

function WeaponIcon({ weapon }: { weapon: Weapon }) {
  if (/tarcz|pawęż|puklerz/.test(weapon.name.toLocaleLowerCase("pl-PL")))
    return <Shield size={18} />;
  if (weapon.type === "melee") return <Sword size={18} />;
  if (weapon.type === "ranged") return <BowArrow size={18} />;
  if (weapon.type === "thrown") return <Bomb size={18} />;
  return <Package2 size={18} />;
}

export function WeaponsTile({ readOnly = false }: { readOnly?: boolean }) {
  const values = useFormulaValues();
  const weapons = useCharacterStore((state) => state.character.weapons);
  const addWeapon = useCharacterStore((state) => state.addWeapon);
  const updateWeapon = useCharacterStore((state) => state.updateWeapon);
  const removeWeapon = useCharacterStore((state) => state.removeWeapon);
  const [edited, setEdited] = useState<number | "new" | null>(null);
  const close = () => setEdited(null);
  const editedWeapon = typeof edited === "number" ? weapons[edited] : undefined;

  return (
    <UiTile
      title="Uzbrojenie"
      titleIcon={<Sword size={18} />}
      collapsible={false}
      rightSection={
        readOnly ? undefined : (
          <Button
            size="compact-sm"
            variant="light"
            leftSection={<Plus size={14} />}
            onClick={() => setEdited("new")}
          >
            Dodaj broń
          </Button>
        )
      }
    >
      {weapons.length === 0 ? (
        <Text size="sm" color="muted">
          Nie masz dodanej broni.
        </Text>
      ) : (
        <ul className={s.rack}>
          {weapons.map((weapon, index) => {
            const name = weapon.name.trim() || `Broń ${index + 1}`;
            const damage = weapon.damage.trim();
            const notes = weapon.notes;
            return (
              <li key={index} className={s.weapon}>
                <span className={s.icon} aria-hidden>
                  <WeaponIcon weapon={weapon} />
                </span>
                <div className={s.head}>
                  <span className={s.name}>
                    {name}
                    {weapon.count !== 1 ? (
                      <small> ×{weapon.count}</small>
                    ) : null}
                  </span>
                  <span className={s.kind}>
                    {WEAPON_TYPE_LABELS[weapon.type]}
                    {weapon.weight > 0
                      ? ` · ${weapon.weight.toFixed(1)} j`
                      : ""}
                  </span>
                </div>
                {damage ? (
                  <span className={s.damage}>
                    <small>Obrażenia</small>
                    <span>
                      <FormulaText text={damage} standalone />
                    </span>
                  </span>
                ) : null}
                {readOnly ? null : (
                  <IconButton
                    className={s.edit}
                    tooltip="Edytuj broń"
                    aria-label={`Edytuj: ${name}`}
                    onClick={() => setEdited(index)}
                  >
                    <Pencil size={15} />
                  </IconButton>
                )}
                {notes.trim() ? (
                  <Text
                    as="div"
                    size="sm"
                    color="secondary"
                    className={s.notes}
                  >
                    {renderNotes(notes, values, index, readOnly)}
                  </Text>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      {edited === "new" ? (
        <WeaponEditorDialog
          weapon={emptyWeapon()}
          onClose={close}
          onSave={(weapon) => {
            addWeapon(weapon);
            close();
          }}
        />
      ) : null}
      {typeof edited === "number" && editedWeapon ? (
        <WeaponEditorDialog
          weapon={editedWeapon}
          onClose={close}
          onSave={(weapon) => {
            updateWeapon(edited, weapon);
            close();
          }}
          onRemove={() => {
            removeWeapon(edited);
            close();
          }}
        />
      ) : null}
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

// Keep original offsets (including leading whitespace) for independently switchable entries.
function renderNotes(
  notes: string,
  values: ReturnType<typeof useFormulaValues>,
  weaponIndex: number,
  readOnly: boolean,
) {
  const pieces = [];
  let cursor = 0;
  for (const token of parseBackpackNotes(notes, values)) {
    if (token.kind === "weight") continue;
    pieces.push(prose(notes.slice(cursor, token.start), cursor));
    if (token.kind === "bonus")
      pieces.push(
        <EquipmentBonus
          key={token.start}
          weaponIndex={weaponIndex}
          bonus={token}
          readOnly={readOnly}
        />,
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
