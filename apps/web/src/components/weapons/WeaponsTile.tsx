/**
 * Why: every weapon at once, readable without clicking through tabs: name, damage and its special rules. The
 * pencil on a weapon opens its form.
 * Use in: EquipmentTab, BattleTab (`readOnly`: no adding or editing in a fight). `WeaponRack` is the
 * list alone, for any character (PartySheetDialog).
 */
import { FormulaText } from "@/components/shared/FormulaText";
import type { FormulaValues } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import type { Weapon } from "@/types/schemas";
import { Button, IconButton, Text, UiTile } from "@/ui";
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

export function WeaponRack({
  weapons,
  values,
  onEdit,
}: {
  weapons: readonly Weapon[];
  /** Numbers for the formulas; unset = the open character's. */
  values?: FormulaValues | null;
  onEdit?: (index: number) => void;
}) {
  return (
    <ul className={s.rack}>
      {weapons.map((weapon, index) => {
        const name = weapon.name.trim() || `Broń ${index + 1}`;
        const damage = weapon.damage.trim();
        const notes = weapon.notes.trim();
        return (
          <li key={index} className={s.weapon}>
            <span className={s.icon} aria-hidden>
              <WeaponIcon weapon={weapon} />
            </span>
            <div className={s.head}>
              <span className={s.name}>
                {name}
                {weapon.count !== 1 ? <small> ×{weapon.count}</small> : null}
              </span>
              <span className={s.kind}>
                {WEAPON_TYPE_LABELS[weapon.type]}
                {weapon.weight > 0 ? ` · ${weapon.weight.toFixed(1)} j` : ""}
              </span>
            </div>
            {damage ? (
              <span className={s.damage}>
                <small>Obrażenia</small>
                <span>
                  <FormulaText text={damage} standalone values={values} />
                </span>
              </span>
            ) : null}
            {onEdit ? (
              <IconButton
                className={s.edit}
                tooltip="Edytuj broń"
                aria-label={`Edytuj: ${name}`}
                onClick={() => onEdit(index)}
              >
                <Pencil size={15} />
              </IconButton>
            ) : null}
            {notes ? (
              <Text as="div" size="sm" color="secondary" className={s.notes}>
                <FormulaText text={notes} values={values} />
              </Text>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function WeaponsTile({ readOnly = false }: { readOnly?: boolean }) {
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
        <WeaponRack
          weapons={weapons}
          onEdit={readOnly ? undefined : setEdited}
        />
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
