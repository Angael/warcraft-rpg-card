import { FormulaText } from "@/components/shared/FormulaText";
import { useCharacterStore } from "@/store/characterStore";
import type { Weapon } from "@/types/schemas";
import { Button, Group, IconButton, Stack, Text } from "@/ui";
import { Modal, NumberInput, Select, TextInput, Textarea } from "@mantine/core";
import {
  Bomb,
  BowArrow,
  Package2,
  Pencil,
  Plus,
  Shield,
  Sword,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import classes from "./WeaponLoadoutPanel.module.css";

const emptyWeapon = (): Weapon => ({
  name: "",
  type: "melee",
  damage: "",
  hitModifier: 0,
  count: 1,
  weight: 1,
  notes: "",
});

function weaponTypeLabel(weapon: Weapon): string {
  if (weapon.type === "melee") return "Wręcz";
  if (weapon.type === "ranged") return "Dystansowa";
  if (weapon.type === "thrown") return "Rzucana";
  return "Inna";
}

function WeaponTypeIcon({ weapon }: { weapon: Weapon }) {
  const lowered = weapon.name.toLocaleLowerCase("pl-PL");
  if (weapon.type === "melee") return <Sword size={18} />;
  if (weapon.type === "ranged") return <BowArrow size={18} />;
  if (weapon.type === "thrown") return <Bomb size={18} />;
  if (lowered.includes("tarcz")) return <Shield size={18} />;
  return <Package2 size={18} />;
}

interface WeaponLoadoutPanelProps {
  readOnly?: boolean;
}

export function WeaponLoadoutPanel({
  readOnly = false,
}: WeaponLoadoutPanelProps) {
  const weapons = useCharacterStore((state) => state.character.weapons);
  const addWeapon = useCharacterStore((state) => state.addWeapon);
  const updateWeapon = useCharacterStore((state) => state.updateWeapon);
  const removeWeapon = useCharacterStore((state) => state.removeWeapon);

  const [activeWeaponIndex, setActiveWeaponIndex] = useState(0);
  const [editOpen, setEditOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<Weapon>(emptyWeapon());

  const weapon = weapons[activeWeaponIndex] ?? null;

  const addWeaponAndOpenEditor = () => {
    const nextWeapon = emptyWeapon();
    const newIndex = weapons.length;
    addWeapon(nextWeapon);
    setActiveWeaponIndex(newIndex);
    setEditingIndex(newIndex);
    setDraft(nextWeapon);
    setEditOpen(true);
  };

  const openEditModal = (index: number) => {
    const current = weapons[index];
    if (!current) return;
    setEditingIndex(index);
    setDraft(current);
    setEditOpen(true);
  };

  const saveWeapon = () => {
    if (editingIndex === null) return;
    updateWeapon(editingIndex, draft);
    setEditOpen(false);
  };

  const removeActiveWeapon = () => {
    if (!weapon) return;
    removeWeapon(activeWeaponIndex);
    setActiveWeaponIndex((current) => {
      if (weapons.length <= 1) return 0;
      return Math.min(current, weapons.length - 2);
    });
  };

  return (
    <Stack gap="sm">
      <Group justify="space-between" align="center" gap="sm" wrap="nowrap">
        <Group gap="xs" wrap="nowrap" className={classes.selectorRow}>
          {weapons.map((entry, index) => (
            <Button
              key={`${entry.name}-${index}`}
              size="compact-sm"
              variant={index === activeWeaponIndex ? "filled" : "light"}
              tone={index === activeWeaponIndex ? "accent" : "neutral"}
              onClick={() => setActiveWeaponIndex(index)}
            >
              {entry.name.trim() || `Broń ${index + 1}`}
            </Button>
          ))}
        </Group>

        {!readOnly ? (
          <Button
            size="compact-sm"
            leftSection={<Plus size={14} />}
            onClick={addWeaponAndOpenEditor}
          >
            Dodaj broń
          </Button>
        ) : null}
      </Group>

      {weapon ? (
        <div className={classes.weaponFocus}>
          <Group justify="space-between" align="flex-start" wrap="nowrap">
            <Group gap={10} align="center" wrap="nowrap">
              <span className={classes.typeIcon}>
                <WeaponTypeIcon weapon={weapon} />
              </span>
              <div>
                <Text weight="black" size="lg" style={{ lineHeight: 1.1 }}>
                  {weapon.name.trim() || "Nowa broń"}
                  {weapon.count !== 1 ? ` (x${weapon.count})` : ""}
                </Text>
                <Text size="sm" color="muted">
                  {weaponTypeLabel(weapon)}
                </Text>
              </div>
            </Group>

            {!readOnly ? (
              <Group gap={4}>
                <IconButton
                  variant="subtle"
                  tooltip="Edytuj broń"
                  onClick={() => openEditModal(activeWeaponIndex)}
                >
                  <Pencil size={16} />
                </IconButton>
                <IconButton
                  variant="subtle"
                  tone="danger"
                  tooltip="Usuń broń"
                  onClick={removeActiveWeapon}
                >
                  <Trash2 size={16} />
                </IconButton>
              </Group>
            ) : null}
          </Group>
          {weapon.damage.trim() || weapon.notes.trim() ? (
            <Stack gap={6}>
              {weapon.damage.trim() ? (
                <Text
                  size="sm"
                  color="secondary"
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  Obrażenia:{" "}
                  <FormulaText text={weapon.damage.trim()} standalone />
                </Text>
              ) : null}
              {weapon.notes.trim() ? (
                <Text
                  size="sm"
                  color="secondary"
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  <FormulaText text={weapon.notes.trim()} />
                </Text>
              ) : null}
            </Stack>
          ) : null}

          {weapon.weight > 0 ? (
            <Text className={classes.weightCaption}>
              {weapon.weight.toFixed(1)} j
            </Text>
          ) : null}
        </div>
      ) : (
        <Text size="sm" color="muted">
          Nie masz dodanej broni.
        </Text>
      )}

      {!readOnly ? (
        <Modal
          opened={editOpen}
          onClose={() => setEditOpen(false)}
          title="Edytuj broń"
          centered
        >
          <Stack gap="md">
            <TextInput
              label="Nazwa"
              placeholder="Np. Miecz długi"
              value={draft.name}
              onChange={(e) =>
                setDraft({ ...draft, name: e.currentTarget.value })
              }
            />
            <Select
              label="Typ broni"
              data={[
                { value: "melee", label: "Wręcz" },
                { value: "ranged", label: "Dystansowa" },
                { value: "thrown", label: "Rzucana" },
                { value: "other", label: "Inna" },
              ]}
              value={draft.type}
              onChange={(value) =>
                setDraft({
                  ...draft,
                  type:
                    value === "melee" ||
                    value === "ranged" ||
                    value === "thrown" ||
                    value === "other"
                      ? value
                      : "melee",
                })
              }
            />
            <Group grow>
              <NumberInput
                label="Ilość"
                min={0}
                step={1}
                allowDecimal={false}
                value={draft.count}
                onChange={(value) =>
                  setDraft({ ...draft, count: Math.max(0, Number(value) || 0) })
                }
              />
              <NumberInput
                label="Waga (j)"
                min={0}
                step={0.1}
                decimalScale={1}
                fixedDecimalScale
                value={draft.weight}
                onChange={(value) =>
                  setDraft({
                    ...draft,
                    weight:
                      Math.round(Math.max(0, Number(value) || 0) * 10) / 10,
                  })
                }
              />
            </Group>
            <TextInput
              label="Obrażenia"
              placeholder="d6 + 1/20 STR"
              value={draft.damage}
              onChange={(e) =>
                setDraft({ ...draft, damage: e.currentTarget.value })
              }
            />
            <Textarea
              label="Opis"
              placeholder="Opis broni, zasady specjalne, ograniczenia..."
              autosize
              value={draft.notes}
              onChange={(e) =>
                setDraft({ ...draft, notes: e.currentTarget.value })
              }
            />

            <Group justify="flex-end">
              <Button variant="default" onClick={() => setEditOpen(false)}>
                Anuluj
              </Button>
              <Button onClick={saveWeapon}>Zapisz</Button>
            </Group>
          </Stack>
        </Modal>
      ) : null}
    </Stack>
  );
}
