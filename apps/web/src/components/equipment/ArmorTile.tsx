/**
 * Why: worn armour as a paper doll: four fixed slots, what is in each and what it gives. It changes when the
 * character finds better armour, so the page only shows it; a slot (or the pencil) opens the editor with that
 * slot's name ready to type.
 * Use in: EquipmentTab. The combat value (with bonuses, rounded down) is "Pancerz" in DerivedStatsTile.
 */
import { useCharacterStore } from "@/store/characterStore";
import type { ArmorPiece } from "@/types/schemas";
import {
  Button,
  Dialog,
  Group,
  IconButton,
  NumberInput,
  PlainButton,
  Stack,
  Text,
  TextInput,
  UiTile,
} from "@/ui";
import { Footprints, Hand, HardHat, Pencil, Shield, Shirt } from "lucide-react";
import { memo, useEffect, useState } from "react";
import s from "./ArmorTile.module.css";

const ARMOR_SLOTS = ["Głowa", "Tułów", "Ręce", "Nogi"] as const;
type ArmorSlot = (typeof ARMOR_SLOTS)[number];

const SLOT_ICONS = {
  Głowa: HardHat,
  Tułów: Shirt,
  Ręce: Hand,
  Nogi: Footprints,
} satisfies Record<ArmorSlot, unknown>;

const createArmorPiece = (slot: ArmorSlot): ArmorPiece => ({
  slot,
  name: "",
  armorValue: 0,
  weight: 0,
  notes: "",
});

export const ArmorTile = memo(function ArmorTile() {
  const armor = useCharacterStore((state) => state.character.equipment.armor);
  const addArmor = useCharacterStore((state) => state.addArmor);
  const updateArmor = useCharacterStore((state) => state.updateArmor);
  const [editedSlot, setEditedSlot] = useState<ArmorSlot | null>(null);

  useEffect(() => {
    for (const slot of ARMOR_SLOTS) {
      if (!armor.some((piece) => piece.slot === slot))
        addArmor(createArmorPiece(slot));
    }
  }, [armor, addArmor]);

  const slots = ARMOR_SLOTS.map((slot) => {
    const index = armor.findIndex((piece) => piece.slot === slot);
    return { slot, index, piece: armor[index] ?? createArmorPiece(slot) };
  });
  const total = slots.reduce((sum, { piece }) => sum + piece.armorValue, 0);
  const update = (index: number, change: Partial<ArmorPiece>) => {
    const piece = armor[index];
    if (piece) updateArmor(index, { ...piece, ...change });
  };

  return (
    <UiTile
      title="Zbroja"
      titleIcon={<Shield size={18} />}
      collapsible={false}
      rightSection={
        <Group gap={6} wrap="nowrap">
          <Text as="span" className={s.total}>
            <small>suma</small> {total}
          </Text>
          <IconButton
            tooltip="Edytuj zbroję"
            onClick={() => setEditedSlot("Głowa")}
          >
            <Pencil size={16} />
          </IconButton>
        </Group>
      }
    >
      <div className={s.slots}>
        {slots.map(({ slot, piece }) => {
          const Icon = SLOT_ICONS[slot];
          const worn = piece.name.trim() !== "" || piece.armorValue > 0;
          return (
            <PlainButton
              key={slot}
              className={s.slot}
              data-worn={worn || undefined}
              onClick={() => setEditedSlot(slot)}
            >
              <span className={s.icon}>
                <Icon size={17} aria-hidden />
              </span>
              <span className={s.text}>
                <small>{slot}</small>
                <span>
                  {piece.name.trim() || (worn ? "Bez nazwy" : "Puste")}
                </span>
              </span>
              <b className={s.value}>{worn ? piece.armorValue : "—"}</b>
            </PlainButton>
          );
        })}
      </div>

      <Dialog
        opened={editedSlot !== null}
        onClose={() => setEditedSlot(null)}
        title="Edytuj zbroję"
        size="sm"
      >
        <Stack gap="sm">
          {slots.map(({ slot, index, piece }) => (
            <div key={slot} className={s.fields}>
              <TextInput
                label={slot}
                placeholder="Nazwa zbroi"
                value={piece.name}
                autoFocus={slot === editedSlot}
                onChange={(event) =>
                  update(index, { name: event.currentTarget.value })
                }
              />
              <NumberInput
                label="Pancerz"
                aria-label={`${slot} pancerz`}
                min={0}
                step={0.5}
                decimals={1}
                value={piece.armorValue}
                onChange={(armorValue) => update(index, { armorValue })}
              />
            </div>
          ))}
          <Group justify="flex-end">
            <Button onClick={() => setEditedSlot(null)}>Gotowe</Button>
          </Group>
        </Stack>
      </Dialog>
    </UiTile>
  );
});
