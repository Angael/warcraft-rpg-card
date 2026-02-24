import { UiTile } from "@/components/UiTile";
import { TileValuePill } from "@/components/ui/TileValuePill";
import { CLASS_NAME } from "@/data/classes";
import {
  CLASS_BUM_FORMULA_BY_CLASS,
  calculateClassBUM,
  calculateUM,
} from "@/lib/calculations";
import { getSkillRankByName } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Group, NumberInput, Stack, Text, Tooltip } from "@mantine/core";
import { WandSparkles } from "lucide-react";
import { memo } from "react";

export const MagicSkillsPanel = memo(function MagicSkillsPanel() {
  const classId = useCharacterStore((state) => state.character.classId);
  const characterClass = CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? "";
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
  const smRank = getSkillRankByName(skills, "Sztuka Magiczna (SM)");
  const smFromRank = smRank * 10;

  const knownClassName = (
    Object.keys(CLASS_BUM_FORMULA_BY_CLASS) as Array<
      keyof typeof CLASS_BUM_FORMULA_BY_CLASS
    >
  ).find((className) => className === characterClass);
  const baseBUM = knownClassName
    ? calculateClassBUM(knownClassName, spt, cha, sta, intValue)
    : 0;
  const umValue = calculateUM(baseBUM, smRank, bumBonusFromEquipment || 0);
  const bumFormula = knownClassName
    ? CLASS_BUM_FORMULA_BY_CLASS[knownClassName]
    : "Brak wzoru dla tej klasy";

  return (
    <UiTile
      title="Umiejętności Magiczne"
      titleIcon={<WandSparkles size={18} />}
      defaultExpanded={false}
      rightSection={
        <TileValuePill label="UM" value={`${umValue.toFixed(1)}%`} />
      }
    >
      <Stack gap="xs">
        <Group gap="sm" wrap="nowrap" justify="space-between">
          <Text size="sm" c="dimmed" style={{ whiteSpace: "nowrap" }}>
            Bazowe Umiejętności Magiczne
          </Text>
          <Badge
            variant="light"
            color="gray"
            size="lg"
            style={{ fontFamily: "JetBrains Mono, monospace", minWidth: 72 }}
          >
            {baseBUM.toFixed(1)}%
          </Badge>
        </Group>

        <Group gap="sm" wrap="nowrap" justify="space-between">
          <Tooltip label={`Ranga SM: ${smRank} × 10`} withArrow>
            <Text
              size="sm"
              c="dimmed"
              style={{ whiteSpace: "nowrap", cursor: "help" }}
            >
              Sztuka Magiczna
            </Text>
          </Tooltip>
          <Badge
            variant="light"
            color="gray"
            size="lg"
            style={{ fontFamily: "JetBrains Mono, monospace", minWidth: 72 }}
          >
            {smFromRank}%
          </Badge>
        </Group>

        <Group gap="sm" wrap="nowrap" justify="space-between">
          <Text size="sm" c="dimmed" style={{ whiteSpace: "nowrap" }}>
            Bonus z ekwipunku
          </Text>
          <NumberInput
            value={bumBonusFromEquipment}
            min={0}
            step={1}
            size="xs"
            w={72}
            onChange={(value) =>
              updateBumBonusFromEquipment(Number(value) || 0)
            }
            styles={{
              input: {
                textAlign: "center",
                fontFamily: "JetBrains Mono, monospace",
              },
            }}
          />
        </Group>

        <div
          style={{
            borderTop: "1px solid var(--mantine-color-default-border)",
            paddingTop: "var(--mantine-spacing-xs)",
            marginTop: 2,
          }}
        >
          <Group gap="sm" wrap="nowrap" justify="space-between">
            <Tooltip
              label="Biegłość, z jaką bohater posługuje się szeroko rozumianą magią."
              multiline
              maw={300}
              withArrow
            >
              <Text
                size="sm"
                fw={700}
                style={{ whiteSpace: "nowrap", cursor: "help" }}
              >
                Umiejętności Magiczne
              </Text>
            </Tooltip>
            <Text
              fw={800}
              style={{ fontFamily: "JetBrains Mono, monospace", minWidth: 80 }}
            >
              {umValue.toFixed(1)}%
            </Text>
          </Group>
        </div>

        <Text size="xs" c="dimmed" lh={1.3}>
          BUM: {bumFormula}
        </Text>
      </Stack>
    </UiTile>
  );
});
