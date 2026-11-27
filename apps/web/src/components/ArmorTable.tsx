import { Group, Stack, Text } from "@/components/ui/primitives";
import { useCharacterStore } from "@/store/characterStore";
import type { ArmorPiece } from "@/types/schemas";
import { Badge, NumberInput, Table, TextInput } from "@mantine/core";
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
        <Text size="sm" fw={600}>
          Sloty pancerza
        </Text>
        <Badge variant="light" color="blue" size="lg">
          Suma: {totalArmor}
        </Badge>
      </Group>

      <div style={{ overflowX: "auto" }}>
        <Table withTableBorder withColumnBorders striped={false}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={120}>Slot</Table.Th>
              <Table.Th>Nazwa</Table.Th>
              <Table.Th w={120}>Pancerz</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {ARMOR_SLOTS.map((slot) => {
              const index = armor.findIndex((piece) => piece.slot === slot);
              const piece =
                index !== -1 ? armor[index] : createArmorPiece(slot);
              return (
                <Table.Tr key={slot}>
                  <Table.Td>
                    <Text size="sm" fw={600}>
                      {slot}
                    </Text>
                  </Table.Td>
                  <Table.Td>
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
                  </Table.Td>
                  <Table.Td>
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
                  </Table.Td>
                </Table.Tr>
              );
            })}
          </Table.Tbody>
        </Table>
      </div>
    </Stack>
  );
});
