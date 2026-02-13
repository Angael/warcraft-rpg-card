import { useCharacterStore } from "@/store/characterStore";
import type { Weapon } from "@/types/schemas";
import {
  Button,
  Card,
  Grid,
  Group,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { memo, useState } from "react";

export const WeaponsTable = memo(function WeaponsTable() {
  const weapons = useCharacterStore((state) => state.character.weapons);
  const addWeapon = useCharacterStore((state) => state.addWeapon);
  const updateWeapon = useCharacterStore((state) => state.updateWeapon);
  const removeWeapon = useCharacterStore((state) => state.removeWeapon);

  const [newWeapon, setNewWeapon] = useState<Weapon>({
    name: "",
    damage: "",
    hitBonus: 0,
    critical: "",
    range: "",
    notes: "",
  });

  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newWeapon.name.trim()) {
      addWeapon(newWeapon);
      setNewWeapon({
        name: "",
        damage: "",
        hitBonus: 0,
        critical: "",
        range: "",
        notes: "",
      });
      setIsAdding(false);
    }
  };

  return (
    <Stack gap="md">
      {weapons.map((weapon, index) => (
        <Card key={index} withBorder padding="md" className="bg-gray-50">
          <Grid gutter="sm">
            <Grid.Col span={3}>
              <TextInput
                label="Nazwa broni"
                value={weapon.name}
                onChange={(e) =>
                  updateWeapon(index, {
                    ...weapon,
                    name: e.currentTarget.value,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Obrażenia"
                placeholder="1d8+2"
                value={weapon.damage}
                onChange={(e) =>
                  updateWeapon(index, {
                    ...weapon,
                    damage: e.currentTarget.value,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Bonus do trafienia"
                value={weapon.hitBonus}
                onChange={(value) =>
                  updateWeapon(index, {
                    ...weapon,
                    hitBonus: Number(value) || 0,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Krytyczne"
                placeholder="19-20/x2"
                value={weapon.critical}
                onChange={(e) =>
                  updateWeapon(index, {
                    ...weapon,
                    critical: e.currentTarget.value,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Zasięg"
                placeholder="—"
                value={weapon.range}
                onChange={(e) =>
                  updateWeapon(index, {
                    ...weapon,
                    range: e.currentTarget.value,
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
                  onClick={() => removeWeapon(index)}
                >
                  ×
                </Button>
              </div>
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Notatki"
                placeholder="Dodatkowe notatki o broni..."
                value={weapon.notes}
                onChange={(e) =>
                  updateWeapon(index, {
                    ...weapon,
                    notes: e.currentTarget.value,
                  })
                }
              />
            </Grid.Col>
          </Grid>
        </Card>
      ))}

      {isAdding ? (
        <Card withBorder padding="md" className="bg-blue-50">
          <Grid gutter="sm">
            <Grid.Col span={3}>
              <TextInput
                label="Nazwa broni"
                placeholder="Miecz długi"
                value={newWeapon.name}
                onChange={(e) =>
                  setNewWeapon({ ...newWeapon, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Obrażenia"
                placeholder="1d8+2"
                value={newWeapon.damage}
                onChange={(e) =>
                  setNewWeapon({ ...newWeapon, damage: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Bonus do trafienia"
                value={newWeapon.hitBonus}
                onChange={(value) =>
                  setNewWeapon({ ...newWeapon, hitBonus: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Krytyczne"
                placeholder="19-20/x2"
                value={newWeapon.critical}
                onChange={(e) =>
                  setNewWeapon({
                    ...newWeapon,
                    critical: e.currentTarget.value,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <TextInput
                label="Zasięg"
                placeholder="—"
                value={newWeapon.range}
                onChange={(e) =>
                  setNewWeapon({ ...newWeapon, range: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Notatki"
                placeholder="Dodatkowe notatki o broni..."
                value={newWeapon.notes}
                onChange={(e) =>
                  setNewWeapon({ ...newWeapon, notes: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Group>
                <Button onClick={handleAdd}>Dodaj broń</Button>
                <Button variant="default" onClick={() => setIsAdding(false)}>
                  Anuluj
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setIsAdding(true)} fullWidth>
          + Dodaj broń
        </Button>
      )}
    </Stack>
  );
});
