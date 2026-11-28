import { useCharacterStore } from "@/store/characterStore";
import type { ArmorPiece } from "@/types/schemas";
import { Badge, Group, Stack, Table, Text } from "@/ui";
import { NumberInput, TextInput } from "@mantine/core";
import { memo, useEffect } from "react";

const ARMOR_SLOTS = ["Głowa", "Tułów", "Ręce", "Nogi"] as const;

const createArmorPiece = (slot: (typeof ARMOR_SLOTS)[number]): ArmorPiece => ({
  slot,
  name: "",
  armorValue: 0,
  weight: 0,
  notes: "",
});

export const ArmorTable = memo(function ArmorTable() {
  const armor = useCharacterStore((state) => state.character.equipment.armor);
  const addArmor = useCharacterStore((state) => state.addArmor);
  const updateArmor = useCharacterStore((state) => state.updateArmor);

  useEffect(() => {
    for (const slot of ARMOR_SLOTS) {
      const exists = armor.some((piece) => piece.slot === slot);
      if (!exists) {
        addArmor(createArmorPiece(slot));
      }
    }
  }, [armor, addArmor]);

  const totalArmor = ARMOR_SLOTS.reduce((sum, slot) => {
    const piece = armor.find((entry) => entry.slot === slot);
    return sum + (piece?.armorValue ?? 0);
  }, 0);

  return (
    <Stack gap="xs">
      <Group justify="space-between">
        <Text size="sm" weight="semibold">
          Sloty pancerza
        </Text>
        <Badge variant="light" tone="info" size="lg">
          Suma: {totalArmor}
        </Badge>
      </Group>

      <Table density="compact" striped={false}>
        <thead>
          <tr>
            <th style={{ width: 120 }}>Slot</th>
            <th>Nazwa</th>
            <th style={{ width: 120 }}>Pancerz</th>
          </tr>
        </thead>
        <tbody>
          {ARMOR_SLOTS.map((slot) => {
            const index = armor.findIndex((piece) => piece.slot === slot);
            const piece = index !== -1 ? armor[index] : createArmorPiece(slot);
            return (
              <tr key={slot}>
                <td>
                  <Text size="sm" weight="semibold">
                    {slot}
                  </Text>
                </td>
                <td>
                  <TextInput
                    size="xs"
                    placeholder="Nazwa zbroi"
                    value={piece.name}
                    onChange={(event) =>
                      index !== -1 &&
                      updateArmor(index, {
                        ...piece,
                        name: event.currentTarget.value,
                      })
                    }
                  />
                </td>
                <td>
                  <NumberInput
                    size="xs"
                    min={0}
                    hideControls
                    value={piece.armorValue}
                    onChange={(value) =>
                      index !== -1 &&
                      updateArmor(index, {
                        ...piece,
                        armorValue: Math.max(0, Number(value) || 0),
                      })
                    }
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </Stack>
  );
});
