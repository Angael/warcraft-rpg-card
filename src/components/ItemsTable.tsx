import { useCharacterStore } from "@/store/characterStore";
import type { Item } from "@/types/schemas";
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

export const ItemsTable = memo(function ItemsTable() {
  const items = useCharacterStore((state) => state.character.equipment.items);
  const addItem = useCharacterStore((state) => state.addItem);
  const updateItem = useCharacterStore((state) => state.updateItem);
  const removeItem = useCharacterStore((state) => state.removeItem);

  const [newItem, setNewItem] = useState<Item>({
    name: "",
    quantity: 1,
    weight: 0,
    description: "",
  });

  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newItem.name.trim()) {
      addItem(newItem);
      setNewItem({
        name: "",
        quantity: 1,
        weight: 0,
        description: "",
      });
      setIsAdding(false);
    }
  };

  return (
    <Stack gap="md">
      {items.map((item, index) => (
        <Card key={index} withBorder padding="md" className="bg-gray-50">
          <Grid gutter="sm">
            <Grid.Col span={4}>
              <TextInput
                label="Nazwa przedmiotu"
                value={item.name}
                onChange={(e) =>
                  updateItem(index, { ...item, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Ilość"
                min={0}
                value={item.quantity}
                onChange={(value) =>
                  updateItem(index, { ...item, quantity: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Waga (kg)"
                min={0}
                step={0.1}
                value={item.weight}
                onChange={(value) =>
                  updateItem(index, { ...item, weight: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Opis"
                value={item.description}
                onChange={(e) =>
                  updateItem(index, {
                    ...item,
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
                  onClick={() => removeItem(index)}
                >
                  ×
                </Button>
              </div>
            </Grid.Col>
          </Grid>
        </Card>
      ))}

      {isAdding ? (
        <Card withBorder padding="md" className="bg-blue-50">
          <Grid gutter="sm">
            <Grid.Col span={4}>
              <TextInput
                label="Nazwa przedmiotu"
                placeholder="Mikstura leczenia"
                value={newItem.name}
                onChange={(e) =>
                  setNewItem({ ...newItem, name: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Ilość"
                min={0}
                value={newItem.quantity}
                onChange={(value) =>
                  setNewItem({ ...newItem, quantity: Number(value) || 1 })
                }
              />
            </Grid.Col>
            <Grid.Col span={2}>
              <NumberInput
                label="Waga (kg)"
                min={0}
                step={0.1}
                value={newItem.weight}
                onChange={(value) =>
                  setNewItem({ ...newItem, weight: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <TextInput
                label="Opis"
                placeholder="Opis przedmiotu..."
                value={newItem.description}
                onChange={(e) =>
                  setNewItem({ ...newItem, description: e.currentTarget.value })
                }
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Group>
                <Button onClick={handleAdd}>Dodaj przedmiot</Button>
                <Button variant="default" onClick={() => setIsAdding(false)}>
                  Anuluj
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setIsAdding(true)} fullWidth>
          + Dodaj przedmiot
        </Button>
      )}
    </Stack>
  );
});
