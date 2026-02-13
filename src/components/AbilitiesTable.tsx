import { useCharacterStore } from "@/store/characterStore";
import type { Ability, PermanentBonus } from "@/types/schemas";
import {
  Button,
  Card,
  Grid,
  Group,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";
import { memo, useState } from "react";

export const AbilitiesTable = memo(function AbilitiesTable() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );
  const permanentBonuses = useCharacterStore(
    (state) => state.character.abilities.permanentBonuses,
  );
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const removeAbility = useCharacterStore((state) => state.removeAbility);
  const addPermanentBonus = useCharacterStore(
    (state) => state.addPermanentBonus,
  );
  const updatePermanentBonus = useCharacterStore(
    (state) => state.updatePermanentBonus,
  );
  const removePermanentBonus = useCharacterStore(
    (state) => state.removePermanentBonus,
  );

  const [newAbility, setNewAbility] = useState<Ability>({
    name: "",
    type: "",
    description: "",
    cost: "",
    cooldown: "",
  });

  const [newBonus, setNewBonus] = useState<PermanentBonus>({
    name: "",
    description: "",
    effect: "",
  });

  const [isAddingAbility, setIsAddingAbility] = useState(false);
  const [isAddingBonus, setIsAddingBonus] = useState(false);

  const handleAddAbility = () => {
    if (newAbility.name.trim()) {
      addAbility(newAbility);
      setNewAbility({
        name: "",
        type: "",
        description: "",
        cost: "",
        cooldown: "",
      });
      setIsAddingAbility(false);
    }
  };

  const handleAddBonus = () => {
    if (newBonus.name.trim()) {
      addPermanentBonus(newBonus);
      setNewBonus({
        name: "",
        description: "",
        effect: "",
      });
      setIsAddingBonus(false);
    }
  };

  return (
    <Stack gap="lg">
      <div>
        <h4 className="text-lg font-semibold mb-3">Aktywne zdolności</h4>
        <Stack gap="md">
          {abilities.map((ability, index) => (
            <Card key={index} withBorder padding="md" className="bg-gray-50">
              <Grid gutter="sm">
                <Grid.Col span={3}>
                  <TextInput
                    label="Nazwa zdolności"
                    value={ability.name}
                    onChange={(e) =>
                      updateAbility(index, {
                        ...ability,
                        name: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={2}>
                  <TextInput
                    label="Typ"
                    placeholder="Zaklęcie, Zdolność"
                    value={ability.type}
                    onChange={(e) =>
                      updateAbility(index, {
                        ...ability,
                        type: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={2}>
                  <TextInput
                    label="Koszt"
                    placeholder="5 Energii"
                    value={ability.cost}
                    onChange={(e) =>
                      updateAbility(index, {
                        ...ability,
                        cost: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={2}>
                  <TextInput
                    label="Czas odnowienia"
                    placeholder="1 tura"
                    value={ability.cooldown}
                    onChange={(e) =>
                      updateAbility(index, {
                        ...ability,
                        cooldown: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={2}>
                  <div className="flex items-end h-full pb-2">
                    <Button
                      color="red"
                      size="sm"
                      fullWidth
                      onClick={() => removeAbility(index)}
                    >
                      ×
                    </Button>
                  </div>
                </Grid.Col>
                <Grid.Col span={12}>
                  <Textarea
                    label="Opis"
                    placeholder="Opisz efekt zdolności..."
                    value={ability.description}
                    onChange={(e) =>
                      updateAbility(index, {
                        ...ability,
                        description: e.currentTarget.value,
                      })
                    }
                    rows={2}
                  />
                </Grid.Col>
              </Grid>
            </Card>
          ))}

          {isAddingAbility ? (
            <Card withBorder padding="md" className="bg-blue-50">
              <Grid gutter="sm">
                <Grid.Col span={3}>
                  <TextInput
                    label="Nazwa zdolności"
                    placeholder="Kula ognia"
                    value={newAbility.name}
                    onChange={(e) =>
                      setNewAbility({
                        ...newAbility,
                        name: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={2}>
                  <TextInput
                    label="Typ"
                    placeholder="Zaklęcie"
                    value={newAbility.type}
                    onChange={(e) =>
                      setNewAbility({
                        ...newAbility,
                        type: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={2}>
                  <TextInput
                    label="Koszt"
                    placeholder="10 Energii"
                    value={newAbility.cost}
                    onChange={(e) =>
                      setNewAbility({
                        ...newAbility,
                        cost: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={2}>
                  <TextInput
                    label="Czas odnowienia"
                    placeholder="3 tury"
                    value={newAbility.cooldown}
                    onChange={(e) =>
                      setNewAbility({
                        ...newAbility,
                        cooldown: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Textarea
                    label="Opis"
                    placeholder="Opisz efekt zdolności..."
                    value={newAbility.description}
                    onChange={(e) =>
                      setNewAbility({
                        ...newAbility,
                        description: e.currentTarget.value,
                      })
                    }
                    rows={2}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Group>
                    <Button onClick={handleAddAbility}>Dodaj zdolność</Button>
                    <Button
                      variant="default"
                      onClick={() => setIsAddingAbility(false)}
                    >
                      Anuluj
                    </Button>
                  </Group>
                </Grid.Col>
              </Grid>
            </Card>
          ) : (
            <Button
              variant="outline"
              onClick={() => setIsAddingAbility(true)}
              fullWidth
            >
              + Dodaj zdolność
            </Button>
          )}
        </Stack>
      </div>

      <div>
        <h4 className="text-lg font-semibold mb-3">Stałe bonusy</h4>
        <Stack gap="md">
          {permanentBonuses.map((bonus, index) => (
            <Card key={index} withBorder padding="md" className="bg-green-50">
              <Grid gutter="sm">
                <Grid.Col span={4}>
                  <TextInput
                    label="Nazwa bonusu"
                    value={bonus.name}
                    onChange={(e) =>
                      updatePermanentBonus(index, {
                        ...bonus,
                        name: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={3}>
                  <TextInput
                    label="Efekt"
                    placeholder="+2 SIŁ"
                    value={bonus.effect}
                    onChange={(e) =>
                      updatePermanentBonus(index, {
                        ...bonus,
                        effect: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={4}>
                  <TextInput
                    label="Opis"
                    value={bonus.description}
                    onChange={(e) =>
                      updatePermanentBonus(index, {
                        ...bonus,
                        description: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={1}>
                  <div className="flex items-end h-full pb-2">
                    <Button
                      color="red"
                      size="sm"
                      fullWidth
                      onClick={() => removePermanentBonus(index)}
                    >
                      ×
                    </Button>
                  </div>
                </Grid.Col>
              </Grid>
            </Card>
          ))}

          {isAddingBonus ? (
            <Card withBorder padding="md" className="bg-blue-50">
              <Grid gutter="sm">
                <Grid.Col span={4}>
                  <TextInput
                    label="Nazwa bonusu"
                    placeholder="Błogosławieństwo siły"
                    value={newBonus.name}
                    onChange={(e) =>
                      setNewBonus({ ...newBonus, name: e.currentTarget.value })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={3}>
                  <TextInput
                    label="Efekt"
                    placeholder="+2 SIŁ"
                    value={newBonus.effect}
                    onChange={(e) =>
                      setNewBonus({
                        ...newBonus,
                        effect: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <TextInput
                    label="Opis"
                    placeholder="Źródło bonusu..."
                    value={newBonus.description}
                    onChange={(e) =>
                      setNewBonus({
                        ...newBonus,
                        description: e.currentTarget.value,
                      })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Group>
                    <Button onClick={handleAddBonus}>Dodaj bonus</Button>
                    <Button
                      variant="default"
                      onClick={() => setIsAddingBonus(false)}
                    >
                      Anuluj
                    </Button>
                  </Group>
                </Grid.Col>
              </Grid>
            </Card>
          ) : (
            <Button
              variant="outline"
              onClick={() => setIsAddingBonus(true)}
              fullWidth
            >
              + Dodaj stały bonus
            </Button>
          )}
        </Stack>
      </div>
    </Stack>
  );
});
