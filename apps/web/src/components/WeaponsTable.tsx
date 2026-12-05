import { FormulaText } from "@/components/shared/FormulaText";
import {
  calculateShotRange,
  calculateThrowRange,
  calculateWeaponHitCalculation,
} from "@/lib/calculations";
import {
  getSkillRankByKey,
  getSkillRankByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { Weapon } from "@/types/schemas";
import {
  Button,
  Card,
  Divider,
  Group,
  IconButton,
  SimpleGrid,
  Stack,
  Text,
} from "@/ui";
import {
  Menu,
  Modal,
  NumberInput,
  Select,
  TextInput,
  Textarea,
} from "@mantine/core";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { memo } from "react";
import { useState } from "react";

export const WeaponsTable = memo(function WeaponsTable() {
  const weapons = useCharacterStore((state) => state.character.weapons);
  const skills = useDerivedCharacter().skillRanks;
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const addWeapon = useCharacterStore((state) => state.addWeapon);
  const updateWeapon = useCharacterStore((state) => state.updateWeapon);
  const removeWeapon = useCharacterStore((state) => state.removeWeapon);

  const mbbRank = getSkillRankByName(skills, "Mistrzostwo Broni Białej (MBB)");
  const mbsRank = getSkillRankByName(
    skills,
    "Mistrzostwo Broni Strzeleckiej (MBS)",
  );
  const ws = getCharacteristicTotal("WS");
  const bs = getCharacteristicTotal("BS");
  const str = getCharacteristicTotal("STR");
  const per = getCharacteristicTotal("PER");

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
      <SimpleGrid
        minColWidth={300}
        keepEmptyColumns
        spacing="md"
        style={{ alignItems: "flex-start" }}
      >
        {weapons.map((weapon, index) => {
          const hitChance = calculateWeaponHitCalculation(
            weapon.type,
            ws,
            bs,
            mbbRank,
            mbsRank,
            weapon.hitModifier,
          ).totalChance;
          const hasHitBadge = hitChance !== 0;
          const hasDamageBadge = weapon.damage.trim() !== "";
          return (
            <Card
              surface="inset"
              key={index}
              padding="md"
              style={{
                background:
                  "linear-gradient(160deg, var(--mantine-color-gray-0), var(--mantine-color-gray-1))",
              }}
            >
              <Group justify="space-between" align="flex-start">
                <Group gap={8} align="center">
                  <Text weight="bold" size="md">
                    {weapon.name.trim() || "Nowa broń"}
                  </Text>
                  {weapon.count !== 1 ? (
                    <Text size="sm" color="muted" weight="bold">
                      (x{weapon.count})
                    </Text>
                  ) : null}
                </Group>

                <Menu position="bottom-end" shadow="md" width={170}>
                  <Menu.Target>
                    <IconButton
                      variant="subtle"
                      tone="neutral"
                      tooltip="Opcje broni"
                    >
                      <MoreVertical size={16} />
                    </IconButton>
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
                  <Stack style={{ marginTop: 6 }} gap={2}>
                    {hasHitBadge ? (
                      <Group justify="space-between" gap="md">
                        <Text size="sm" color="secondary" weight="semibold">
                          Trafienie
                        </Text>
                        <Text size="sm" weight="bold">
                          {hitChance}%
                        </Text>
                      </Group>
                    ) : null}
                    {weapon.type === "thrown" ? (
                      <Group justify="space-between" gap="md">
                        <Text size="sm" color="secondary" weight="semibold">
                          Zasięg rzutu
                        </Text>
                        <Text size="sm" weight="bold">
                          {calculateThrowRange(
                            str,
                            getSkillRankByKey(skills, "atletyka"),
                          ).toFixed(1)}
                          j
                        </Text>
                      </Group>
                    ) : null}
                    {weapon.type === "ranged" ? (
                      <Group justify="space-between" gap="md">
                        <Text size="sm" color="secondary" weight="semibold">
                          Zasięg strzału
                        </Text>
                        <Text size="sm" weight="bold">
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
                        <Text size="sm" color="secondary" weight="semibold">
                          Obrażenia
                        </Text>
                        <Text
                          size="sm"
                          weight="bold"
                          align="right"
                          style={{
                            maxWidth: 220,
                            whiteSpace: "normal",
                            lineHeight: 1.2,
                          }}
                        >
                          <FormulaText text={weapon.damage.trim()} standalone />
                        </Text>
                      </Group>
                    ) : null}
                  </Stack>
                ) : null}
              </div>

              <Divider style={{ marginBlock: "var(--sp-xs)" }} />

              <Stack gap={6}>
                <Text size="sm" color="secondary" weight="medium">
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
                  color="secondary"
                  style={{
                    display: "block",
                    lineHeight: 1.35,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {weapon.notes.trim() ? (
                    <FormulaText text={weapon.notes.trim()} />
                  ) : (
                    "Brak opisu."
                  )}
                </Text>
                <Text size="xs" color="muted" align="right">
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
