import { useCharacterStore } from "@/store/characterStore";
import type { Talent } from "@/types/schemas";
import {
  Accordion,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  Stack,
  Switch,
  TextInput,
  Textarea,
} from "@mantine/core";
import { memo, useState } from "react";

export const TalentsTable = memo(function TalentsTable() {
  const talents = useCharacterStore((state) => state.character.talents);
  const addTalent = useCharacterStore((state) => state.addTalent);
  const updateTalent = useCharacterStore((state) => state.updateTalent);
  const removeTalent = useCharacterStore((state) => state.removeTalent);

  const [newTalent, setNewTalent] = useState<Talent>({
    name: "",
    tier: 5,
    description: "",
    acquired: false,
  });

  const [isAdding, setIsAdding] = useState(false);
  const [currentTier, setCurrentTier] = useState<5 | 10 | 15 | 20 | 25>(5);

  const handleAdd = () => {
    if (newTalent.name.trim()) {
      addTalent({ ...newTalent, tier: currentTier });
      setNewTalent({
        name: "",
        tier: 5,
        description: "",
        acquired: false,
      });
      setIsAdding(false);
    }
  };

  const talentsByTier: Record<
    number,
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

  const tierLabels = {
    5: "Poziom 5",
    10: "Poziom 10",
    15: "Poziom 15",
    20: "Poziom 20",
    25: "Poziom 25",
  };

  return (
    <Stack gap="md">
      <Accordion variant="contained" multiple>
        {[5, 10, 15, 20, 25].map((tier) => (
          <Accordion.Item key={tier} value={`tier-${tier}`}>
            <Accordion.Control>
              <div className="flex items-center justify-between">
                <span>{tierLabels[tier as keyof typeof tierLabels]}</span>
                <Badge color="blue" variant="light">
                  {talentsByTier[tier].length} talentów
                </Badge>
              </div>
            </Accordion.Control>
            <Accordion.Panel>
              <Stack gap="sm">
                {talentsByTier[tier].length === 0 ? (
                  <div className="text-center py-4 text-gray-500">
                    Brak talentów na tym poziomie
                  </div>
                ) : (
                  talentsByTier[tier].map(({ talent, index }) => (
                    <Card
                      key={index}
                      withBorder
                      padding="md"
                      className={talent.acquired ? "bg-green-50" : "bg-gray-50"}
                    >
                      <Grid gutter="sm">
                        <Grid.Col span={4}>
                          <TextInput
                            label="Nazwa talentu"
                            value={talent.name}
                            onChange={(e) =>
                              updateTalent(index, {
                                ...talent,
                                name: e.currentTarget.value,
                              })
                            }
                          />
                        </Grid.Col>
                        <Grid.Col span={7}>
                          <Textarea
                            label="Opis"
                            value={talent.description}
                            onChange={(e) =>
                              updateTalent(index, {
                                ...talent,
                                description: e.currentTarget.value,
                              })
                            }
                            rows={2}
                          />
                        </Grid.Col>
                        <Grid.Col span={1}>
                          <div className="flex items-end h-full pb-2">
                            <Button
                              color="red"
                              size="sm"
                              fullWidth
                              onClick={() => removeTalent(index)}
                            >
                              ×
                            </Button>
                          </div>
                        </Grid.Col>
                        <Grid.Col span={12}>
                          <Switch
                            label="Zdobyty"
                            checked={talent.acquired}
                            onChange={(e) =>
                              updateTalent(index, {
                                ...talent,
                                acquired: e.currentTarget.checked,
                              })
                            }
                          />
                        </Grid.Col>
                      </Grid>
                    </Card>
                  ))
                )}
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>

      {isAdding ? (
        <Card withBorder padding="md" className="bg-blue-50">
          <Grid gutter="sm">
            <Grid.Col span={12}>
              <label className="text-sm font-medium mb-2 block">
                Wybierz poziom
              </label>
              <Group>
                {[5, 10, 15, 20, 25].map((tier) => (
                  <Button
                    key={tier}
                    variant={currentTier === tier ? "filled" : "outline"}
                    onClick={() =>
                      setCurrentTier(tier as 5 | 10 | 15 | 20 | 25)
                    }
                    size="sm"
                  >
                    Poziom {tier}
                  </Button>
                ))}
              </Group>
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Nazwa talentu"
                placeholder="Ulepszone trafienie krytyczne"
                value={newTalent.name}
                onChange={(e) =>
                  setNewTalent({ ...newTalent, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Textarea
                label="Opis"
                placeholder="Opisz efekt talentu..."
                value={newTalent.description}
                onChange={(e) =>
                  setNewTalent({
                    ...newTalent,
                    description: e.currentTarget.value,
                  })
                }
                rows={3}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Switch
                label="Zdobyty"
                checked={newTalent.acquired}
                onChange={(e) =>
                  setNewTalent({
                    ...newTalent,
                    acquired: e.currentTarget.checked,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Group>
                <Button onClick={handleAdd}>Dodaj talent</Button>
                <Button variant="default" onClick={() => setIsAdding(false)}>
                  Anuluj
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setIsAdding(true)} fullWidth>
          + Dodaj talent
        </Button>
      )}
    </Stack>
  );
});
