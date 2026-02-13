import { useCharacterStore } from "@/store/characterStore";
import type { ArmorPiece } from "@/types/schemas";
import {
  Button,
  Card,
  Grid,
  Group,
  NumberInput,
  Select,
  Stack,
  TextInput,
} from "@mantine/core";
import { memo, useState } from "react";

const ARMOR_SLOTS = [
  "Głowa",
  "Tors",
  "Ramiona",
  "Ręce",
  "Nogi",
  "Stopy",
  "Dodatek",
];

export const ArmorTable = memo(function ArmorTable() {
  const armor = useCharacterStore((state) => state.character.equipment.armor);
  const addArmor = useCharacterStore((state) => state.addArmor);
  const updateArmor = useCharacterStore((state) => state.updateArmor);
  const removeArmor = useCharacterStore((state) => state.removeArmor);

  const [newArmor, setNewArmor] = useState<ArmorPiece>({
    slot: "Tors",
    name: "",
    armorValue: 0,
    weight: 0,
    notes: "",
  });

  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newArmor.name.trim()) {
      addArmor(newArmor);
      setNewArmor({
        slot: "Tors",
        name: "",
        armorValue: 0,
        weight: 0,
        notes: "",
      });
      setIsAdding(false);
    }
  };

  return (
    <Stack gap="md">
      {armor.map((piece, index) => (
        <Card key={index} withBorder padding="md" className="bg-gray-50">
          <Grid gutter="sm">
            <Grid.Col span={3}>
              <Select
                label="Miejsce"
                data={ARMOR_SLOTS}
                value={piece.slot}
                onChange={(value) =>
                  updateArmor(index, { ...piece, slot: value || "Tors" })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Nazwa zbroi"
                value={piece.name}
                onChange={(e) =>
                  updateArmor(index, { ...piece, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Wartość zbroi"
                min={0}
                value={piece.armorValue}
                onChange={(value) =>
                  updateArmor(index, {
                    ...piece,
                    armorValue: Number(value) || 0,
                  })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Waga (kg)"
                min={0}
                step={0.1}
                value={piece.weight}
                onChange={(value) =>
                  updateArmor(index, { ...piece, weight: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={1}>
              <div className="flex items-end h-full pb-2">
                <Button
                  color="red"
                  size="sm"
                  fullWidth
                  onClick={() => removeArmor(index)}
                >
                  ×
                </Button>
              </div>
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Notatki"
                placeholder="Specjalne właściwości, zaklęcia..."
                value={piece.notes}
                onChange={(e) =>
                  updateArmor(index, { ...piece, notes: e.currentTarget.value })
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
              <Select
                label="Miejsce"
                data={ARMOR_SLOTS}
                value={newArmor.slot}
                onChange={(value) =>
                  setNewArmor({ ...newArmor, slot: value || "Tors" })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Nazwa zbroi"
                placeholder="Kolczuga"
                value={newArmor.name}
                onChange={(e) =>
                  setNewArmor({ ...newArmor, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Wartość zbroi"
                min={0}
                value={newArmor.armorValue}
                onChange={(value) =>
                  setNewArmor({ ...newArmor, armorValue: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Waga (kg)"
                min={0}
                step={0.1}
                value={newArmor.weight}
                onChange={(value) =>
                  setNewArmor({ ...newArmor, weight: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Notatki"
                placeholder="Specjalne właściwości, zaklęcia..."
                value={newArmor.notes}
                onChange={(e) =>
                  setNewArmor({ ...newArmor, notes: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Group>
                <Button onClick={handleAdd}>Dodaj zbroję</Button>
                <Button variant="default" onClick={() => setIsAdding(false)}>
                  Anuluj
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setIsAdding(true)} fullWidth>
          + Dodaj część zbroi
        </Button>
      )}
    </Stack>
  );
});
