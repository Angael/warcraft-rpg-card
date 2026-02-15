import { AbilitiesTable } from "@/components/AbilitiesTable";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import {
  CLASS_BUM_FORMULA_BY_CLASS,
  calculateClassBUM,
} from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import {
  Card,
  NumberInput,
  Stack,
  Table,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";

export function AbilitiesTab() {
  const characterClass = useCharacterStore((state) => state.character.class);
  const skills = useCharacterStore((state) => state.character.skills);
  const bumBonusFromEquipment = useCharacterStore(
    (state) => state.character.abilities.bumBonusFromEquipment,
  );
  const updateBumBonusFromEquipment = useCharacterStore(
    (state) => state.updateBumBonusFromEquipment,
  );
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const spt = getCharacteristicTotal("SPT");
  const cha = getCharacteristicTotal("CHA");
  const sta = getCharacteristicTotal("STA");
  const intValue = getCharacteristicTotal("INT");
  const smRank =
    skills.find(
      (skill) =>
        skill.name.trim().toLocaleLowerCase("pl-PL") === "sztuka magiczna (sm)",
    )?.rank ?? 0;
  const smFromRank = smRank * 10;

  const knownClassName = (
    Object.keys(CLASS_BUM_FORMULA_BY_CLASS) as Array<
      keyof typeof CLASS_BUM_FORMULA_BY_CLASS
    >
  ).find((className) => className === characterClass);
  const baseBUM = knownClassName
    ? calculateClassBUM(knownClassName, spt, cha, sta, intValue)
    : 0;
  const umValue =
    baseBUM + smFromRank + Math.max(0, bumBonusFromEquipment || 0);
  const bumFormula = knownClassName
    ? CLASS_BUM_FORMULA_BY_CLASS[knownClassName]
    : "Brak wzoru dla tej klasy";

  return (
    <Stack gap="lg">
      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Umiejętności Magiczne (UM)
        </Title>
        <Table withTableBorder withColumnBorders className="mb-4">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Bazowe UM</Table.Th>
              <Table.Th>Sztuka Magiczna (ranga * 10)</Table.Th>
              <Table.Th>Bonus UM z ekwipunku</Table.Th>
              <Tooltip
                withArrow
                label="Jest to biegłość, z jaką bohater posługuje się szeroko rozumianą magią."
              >
                <Table.Th>UM (suma)</Table.Th>
              </Tooltip>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            <Table.Tr>
              <Table.Td>{baseBUM.toFixed(1)}%</Table.Td>
              <Table.Td>{smFromRank}%</Table.Td>
              <Table.Td>
                <NumberInput
                  value={bumBonusFromEquipment}
                  min={0}
                  step={1}
                  onChange={(value) =>
                    updateBumBonusFromEquipment(Number(value) || 0)
                  }
                />
              </Table.Td>
              <Table.Td fw={700}>{umValue.toFixed(1)}%</Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>
        <Text size="xs" c="dimmed">
          BUM: {bumFormula} | UM = BUM + SM + dodatkowe modyfikatory
        </Text>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Zdolności
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Zarządzaj aktywnymi i pasywnymi zdolnościami postaci.
        </Text>
        <AbilitiesTable />
      </Card>

      <Card withBorder padding="sm">
        <SkillPointsPanel />
      </Card>
    </Stack>
  );
}
