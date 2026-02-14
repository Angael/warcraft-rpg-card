import { useCharacterStore } from "@/store/characterStore";
import type { Talent } from "@/types/schemas";
import {
  Accordion,
  ActionIcon,
  Badge,
  Button,
  Card,
  Group,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea,
  ThemeIcon,
} from "@mantine/core";
import { Gift, Plus, Sparkles, Trash2 } from "lucide-react";
import { memo, useState } from "react";

const TIERS = [5, 10, 15, 20, 25] as const;

type TalentTier = (typeof TIERS)[number];

const TIER_LABELS: Record<TalentTier, string> = {
  5: "Krąg I • Poziom 5",
  10: "Krąg II • Poziom 10",
  15: "Krąg III • Poziom 15",
  20: "Krąg IV • Poziom 20",
  25: "Krąg V • Poziom 25",
};

const createEmptyTalent = (tier: TalentTier): Talent => ({
  name: "",
  tier,
  description: "",
  acquired: true,
  puCost: getTierCost(tier),
  isFree: false,
  isPassive: false,
});

const getTierCost = (tier: TalentTier): number => Math.floor(tier / 5);

const getUsedPU = (talent: Talent): number =>
  talent.isFree ? 0 : getTierCost(talent.tier as TalentTier);

export const TalentsTable = memo(function TalentsTable() {
  const talents = useCharacterStore((state) => state.character.talents);
  const addTalent = useCharacterStore((state) => state.addTalent);
  const updateTalent = useCharacterStore((state) => state.updateTalent);
  const removeTalent = useCharacterStore((state) => state.removeTalent);
  const [isEditing, setIsEditing] = useState(false);

  const talentsByTier: Record<
    TalentTier,
    Array<{ talent: Talent; index: number }>
  > = {
    5: [],
    10: [],
    15: [],
    20: [],
    25: [],
  };

  talents.forEach((talent, index) => {
    talentsByTier[talent.tier].push({ talent, index });
  });

  const totalUsedPU = talents.reduce(
    (sum, talent) => sum + getUsedPU(talent),
    0,
  );

  return (
    <Stack gap="sm">
      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          {isEditing
            ? "Tryb edycji: możesz dodawać i modyfikować talenty."
            : "Tryb podglądu: widzisz tylko nazwę, opis i status talentu."}
        </Text>
        <Group gap="sm">
          {isEditing ? (
            <Badge color="blue" variant="light" size="lg">
              Łącznie zużyte PU: {totalUsedPU}
            </Badge>
          ) : null}
          <Switch
            label="Edytuj"
            checked={isEditing}
            onChange={(event) => setIsEditing(event.currentTarget.checked)}
          />
        </Group>
      </Group>

      <Accordion variant="separated" multiple defaultValue={["tier-5"]}>
        {TIERS.map((tier) => {
          const tierTalents = talentsByTier[tier];
          const tierUsedPU = tierTalents.reduce(
            (sum, entry) => sum + getUsedPU(entry.talent),
            0,
          );

          return (
            <Accordion.Item key={tier} value={`tier-${tier}`}>
              <Accordion.Control>
                <Group justify="space-between" wrap="nowrap">
                  <Text fw={700}>{TIER_LABELS[tier]}</Text>
                  <Group gap="xs" wrap="nowrap">
                    <Badge variant="light" color="gray">
                      {tierTalents.length} talentów
                    </Badge>
                    {isEditing ? (
                      <Badge variant="light" color="cyan">
                        PU kręgu: {tierUsedPU}
                      </Badge>
                    ) : null}
                  </Group>
                </Group>
              </Accordion.Control>
              <Accordion.Panel>
                <Stack gap="sm">
                  {tierTalents.length === 0 ? (
                    <Text size="sm" c="dimmed" ta="center" py="md">
                      Brak talentów w tym kręgu.
                    </Text>
                  ) : (
                    tierTalents.map(({ talent, index }) => (
                      <Card
                        key={index}
                        withBorder
                        padding="sm"
                        radius="md"
                        style={{
                          background: !talent.isPassive
                            ? "linear-gradient(160deg, var(--mantine-color-teal-0), var(--mantine-color-gray-0))"
                            : "var(--mantine-color-gray-0)",
                        }}
                      >
                        <Stack gap="sm">
                          <Group align="flex-end" wrap="nowrap">
                            {isEditing ? (
                              <>
                                <TextInput
                                  placeholder="Np. Mistrz kontrataku"
                                  value={talent.name}
                                  rightSection={
                                    talent.isPassive ? (
                                      <ThemeIcon
                                        size={20}
                                        variant="light"
                                        color="blue"
                                        radius="xl"
                                      >
                                        <Sparkles size={12} />
                                      </ThemeIcon>
                                    ) : null
                                  }
                                  onChange={(e) =>
                                    updateTalent(index, {
                                      ...talent,
                                      name: e.currentTarget.value,
                                    })
                                  }
                                  style={{ flex: 1 }}
                                />
                                <ActionIcon
                                  color="red"
                                  variant="subtle"
                                  aria-label="Usuń talent"
                                  onClick={() => removeTalent(index)}
                                  mb={2}
                                >
                                  <Trash2 size={16} />
                                </ActionIcon>
                              </>
                            ) : (
                              <Group gap="xs" align="center">
                                <Text fw={600}>
                                  {talent.name || "Nowy talent"}
                                </Text>
                                {talent.isPassive ? (
                                  <ThemeIcon
                                    size={18}
                                    variant="light"
                                    color="blue"
                                    radius="xl"
                                  >
                                    <Sparkles size={11} />
                                  </ThemeIcon>
                                ) : null}
                              </Group>
                            )}
                          </Group>

                          {isEditing ? (
                            <Textarea
                              placeholder="Co daje ten talent?"
                              autosize
                              minRows={2}
                              maxRows={8}
                              value={talent.description}
                              onChange={(e) =>
                                updateTalent(index, {
                                  ...talent,
                                  description: e.currentTarget.value,
                                })
                              }
                            />
                          ) : (
                            <Text
                              size="sm"
                              c={talent.description ? undefined : "dimmed"}
                            >
                              {talent.description || "Brak opisu."}
                            </Text>
                          )}

                          {isEditing ? (
                            <Group
                              justify="space-between"
                              align="center"
                              wrap="wrap"
                            >
                              <Group gap="md" align="center">
                                <Switch
                                  label="Pasywny"
                                  checked={talent.isPassive}
                                  onChange={(e) =>
                                    updateTalent(index, {
                                      ...talent,
                                      isPassive: e.currentTarget.checked,
                                      acquired: !e.currentTarget.checked,
                                    })
                                  }
                                />
                                <Switch
                                  label="Darmowy talent"
                                  thumbIcon={
                                    talent.isFree ? (
                                      <Gift size={12} />
                                    ) : undefined
                                  }
                                  checked={talent.isFree}
                                  onChange={(e) =>
                                    updateTalent(index, {
                                      ...talent,
                                      isFree: e.currentTarget.checked,
                                    })
                                  }
                                />
                              </Group>

                              <Group gap="xs">
                                <Badge variant="light" color="gray">
                                  Koszt: {getTierCost(tier)} PU
                                </Badge>
                                <Badge
                                  variant="light"
                                  color={talent.isFree ? "teal" : "orange"}
                                  size="lg"
                                >
                                  PU talentu: {getUsedPU(talent)}
                                </Badge>
                              </Group>
                            </Group>
                          ) : null}
                        </Stack>
                      </Card>
                    ))
                  )}

                  {isEditing ? (
                    <Group justify="center" pt={4}>
                      <Button
                        size="xs"
                        variant="light"
                        leftSection={<Plus size={14} />}
                        onClick={() => addTalent(createEmptyTalent(tier))}
                      >
                        Dodaj talent
                      </Button>
                    </Group>
                  ) : null}
                </Stack>
              </Accordion.Panel>
            </Accordion.Item>
          );
        })}
      </Accordion>
    </Stack>
  );
});
