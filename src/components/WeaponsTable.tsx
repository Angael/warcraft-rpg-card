import { useCharacterStore } from "@/store/characterStore";
import type { Weapon } from "@/types/schemas";
import {
  ActionIcon,
  Button,
  Card,
  Divider,
  Group,
  Modal,
  NumberInput,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { Pencil, Trash2 } from "lucide-react";
import { memo } from "react";
import { useState } from "react";

export const WeaponsTable = memo(function WeaponsTable() {
  const weapons = useCharacterStore((state) => state.character.weapons);
  const addWeapon = useCharacterStore((state) => state.addWeapon);
  const updateWeapon = useCharacterStore((state) => state.updateWeapon);
  const removeWeapon = useCharacterStore((state) => state.removeWeapon);

  const emptyWeapon = (): Weapon => ({
    name: "",
    damage: "",
    hitBonus: 0,
    critical: "",
    range: "",
    notes: "",
  });

  const [editOpen, setEditOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<Weapon>(emptyWeapon());

  const addWeaponAndOpenEditor = () => {
    const weapon = emptyWeapon();
    const newIndex = weapons.length;
    addWeapon(weapon);
    setEditingIndex(newIndex);
    setDraft(weapon);
    setEditOpen(true);
  };

  const openEditModal = (index: number) => {
    const weapon = weapons[index];
    if (!weapon) return;
    setEditingIndex(index);
    setDraft(weapon);
    setEditOpen(true);
  };

  const saveWeapon = () => {
    if (editingIndex === null) return;
    updateWeapon(editingIndex, draft);
    setEditOpen(false);
  };

  return (
    <Stack gap="md">
      <SimpleGrid cols={{ base: 1, xs: 2, lg: 3 }} spacing="md">
        {weapons.map((weapon, index) => (
          <Card
            key={index}
            withBorder
            padding="md"
            radius="md"
            style={{
              background:
                "linear-gradient(160deg, var(--mantine-color-gray-0), var(--mantine-color-gray-1))",
            }}
          >
            <Group justify="space-between" align="flex-start" mb="xs">
              <div>
                <Text fw={700} size="md">
                  {weapon.name.trim() || "Nowa broń"}
                </Text>
                <Text size="xs" c="dimmed" mt={2}>
                  Trafienie: {weapon.hitBonus}%
                </Text>
              </div>
              <Group gap={4}>
                <ActionIcon
                  variant="subtle"
                  color="blue"
                  aria-label="Edytuj broń"
                  onClick={() => openEditModal(index)}
                >
                  <Pencil size={16} />
                </ActionIcon>
                <ActionIcon
                  variant="subtle"
                  color="red"
                  aria-label="Usuń broń"
                  onClick={() => removeWeapon(index)}
                >
                  <Trash2 size={16} />
                </ActionIcon>
              </Group>
            </Group>

            <Divider my="xs" />

            <Stack gap={6}>
              <Text size="sm" c="dimmed">
                <Text span fw={600}>
                  Obrażenia:
                </Text>{" "}
                {weapon.damage.trim() || "—"}
              </Text>
              <Text
                size="sm"
                display="block"
                style={{ whiteSpace: "pre-wrap" }}
                c="dimmed"
              >
                {weapon.notes.trim() || "Brak opisu."}
              </Text>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>

      <Button variant="outline" onClick={addWeaponAndOpenEditor} fullWidth>
        + Dodaj broń
      </Button>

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
          <NumberInput
            label="Szansa trafienia (%)"
            min={0}
            max={100}
            step={0.1}
            hideControls
            value={draft.hitBonus}
            onChange={(value) =>
              setDraft({ ...draft, hitBonus: Number(value) || 0 })
            }
          />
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
    </Stack>
  );
});
