import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { calculateShotRange, calculateThrowRange } from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import type { Weapon } from "@/types/schemas";
import {
  ActionIcon,
  Button,
  Card,
  Divider,
  Group,
  Menu,
  Modal,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { memo } from "react";
import { useState } from "react";

export const WeaponsTable = memo(function WeaponsTable() {
  const weapons = useCharacterStore((state) => state.character.weapons);
  const skills = useCharacterStore((state) => state.character.skills);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const addWeapon = useCharacterStore((state) => state.addWeapon);
  const updateWeapon = useCharacterStore((state) => state.updateWeapon);
  const removeWeapon = useCharacterStore((state) => state.removeWeapon);

  const mbbRank =
    skills.find((skill) => skill.name === "Mistrzostwo Broni Białej (MBB)")
      ?.rank ?? 0;
  const mbsRank =
    skills.find(
      (skill) => skill.name === "Mistrzostwo Broni Strzeleckiej (MBS)",
    )?.rank ?? 0;
  const ws = getCharacteristicTotal("WS");
  const bs = getCharacteristicTotal("BS");
  const str = getCharacteristicTotal("STR");
  const per = getCharacteristicTotal("PER");

  const calculateWeaponHitChance = (weapon: Weapon): number => {
    const base =
      weapon.type === "melee"
        ? ws + mbbRank * 10
        : weapon.type === "ranged" || weapon.type === "thrown"
          ? bs + mbsRank * 10
          : 0;
    return base + weapon.hitModifier;
  };

  const emptyWeapon = (): Weapon => ({
    name: "",
    type: "melee",
    damage: "",
    hitModifier: 0,
    count: 1,
    weight: 1,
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
        {weapons.map((weapon, index) => {
          const hitChance = calculateWeaponHitChance(weapon);
          const hasHitBadge = hitChance !== 0;
          const hasDamageBadge = weapon.damage.trim() !== "";
          return (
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
              <Group justify="space-between" align="flex-start">
                <Group gap={8} align="center">
                  <Text fw={700} size="md">
                    {weapon.name.trim() || "Nowa broń"}
                  </Text>
                  {weapon.count !== 1 ? (
                    <Text size="sm" c="dimmed" fw={700}>
                      (x{weapon.count})
                    </Text>
                  ) : null}
                </Group>

                <Menu position="bottom-end" shadow="md" width={170}>
                  <Menu.Target>
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      aria-label="Opcje broni"
                    >
                      <MoreVertical size={16} />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item
                      leftSection={<Pencil size={14} />}
                      onClick={() => openEditModal(index)}
                    >
                      Edytuj
                    </Menu.Item>
                    <Menu.Item
                      color="red"
                      leftSection={<Trash2 size={14} />}
                      onClick={() => removeWeapon(index)}
                    >
                      Usuń
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>

              <div>
                {hasHitBadge || hasDamageBadge ? (
                  <Stack gap={2} mt={6}>
                    {hasHitBadge ? (
                      <Group justify="space-between" gap="md">
                        <Text size="sm" c="gray.7" fw={600}>
                          Trafienie
                        </Text>
                        <Text
                          size="sm"
                          fw={700}
                          style={{ fontFamily: "JetBrains Mono, monospace" }}
                        >
                          {hitChance}%
                        </Text>
                      </Group>
                    ) : null}
                    {weapon.type === "thrown" ? (
                      <Group justify="space-between" gap="md">
                        <Text size="sm" c="gray.7" fw={600}>
                          Zasięg rzutu
                        </Text>
                        <Text
                          size="sm"
                          fw={700}
                          style={{ fontFamily: "JetBrains Mono, monospace" }}
                        >
                          {calculateThrowRange(str).toFixed(1)}j
                        </Text>
                      </Group>
                    ) : null}
                    {weapon.type === "ranged" ? (
                      <Group justify="space-between" gap="md">
                        <Text size="sm" c="gray.7" fw={600}>
                          Zasięg strzału
                        </Text>
                        <Text
                          size="sm"
                          fw={700}
                          style={{ fontFamily: "JetBrains Mono, monospace" }}
                        >
                          {calculateShotRange(per).toFixed(1)}j
                        </Text>
                      </Group>
                    ) : null}
                    {hasDamageBadge ? (
                      <Group
                        justify="space-between"
                        gap="md"
                        align="flex-start"
                      >
                        <Text size="sm" c="gray.7" fw={600}>
                          Obrażenia
                        </Text>
                        <Text
                          size="sm"
                          fw={700}
                          ta="right"
                          maw={220}
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            whiteSpace: "normal",
                            lineHeight: 1.2,
                          }}
                        >
                          <ShortcutAwareText text={weapon.damage.trim()} />
                        </Text>
                      </Group>
                    ) : null}
                  </Stack>
                ) : null}
              </div>

              <Divider my="xs" />

              <Stack gap={6}>
                <Text size="sm" c="gray.8" fw={500}>
                  Typ:{" "}
                  {weapon.type === "melee"
                    ? "Wręcz"
                    : weapon.type === "ranged"
                      ? "Dystansowa"
                      : weapon.type === "thrown"
                        ? "Rzucane"
                        : "Inna"}
                </Text>
                <Text
                  size="md"
                  display="block"
                  style={{ whiteSpace: "pre-wrap" }}
                  c="gray.8"
                  lh={1.35}
                >
                  {weapon.notes.trim() ? (
                    <ShortcutAwareText text={weapon.notes.trim()} />
                  ) : (
                    "Brak opisu."
                  )}
                </Text>
                <Text size="xs" c="gray.6" ta="right">
                  Waga: {weapon.weight.toFixed(1)}j
                </Text>
              </Stack>
            </Card>
          );
        })}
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
          <Select
            label="Typ broni"
            data={[
              { value: "melee", label: "Wręcz" },
              { value: "ranged", label: "Dystansowa" },
              { value: "thrown", label: "Rzucane" },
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
          <NumberInput
            label="Modyfikator trafienia"
            step={1}
            hideControls
            value={draft.hitModifier}
            onChange={(value) =>
              setDraft({ ...draft, hitModifier: Number(value) || 0 })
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
                  weight: Math.round(Math.max(0, Number(value) || 0) * 10) / 10,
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
    </Stack>
  );
});
