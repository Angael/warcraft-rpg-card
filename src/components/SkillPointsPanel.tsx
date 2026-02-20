import { getClassStartingData } from "@/data/starting/classStartingData";
import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Group, NumberInput, Text, Tooltip } from "@mantine/core";
import { memo } from "react";

type PointBlockProps = {
  label: string;
  tooltip: string;
  total: number;
  spent: number;
  onSpentChange: (value: number) => void;
};

function PointBlock({
  label,
  tooltip,
  total,
  spent,
  onSpentChange,
}: PointBlockProps) {
  const remaining = total - spent;
  const overspent = remaining < 0;

  return (
    <Group gap="xs" wrap="nowrap">
      <Tooltip label={tooltip} multiline maw={300} withArrow>
        <Text
          size="sm"
          fw={600}
          style={{ cursor: "help", whiteSpace: "nowrap" }}
        >
          {label}
        </Text>
      </Tooltip>
      <NumberInput
        size="xs"
        min={0}
        value={spent}
        onChange={(value) => onSpentChange(Number(value) || 0)}
        w={72}
        styles={{
          input: {
            textAlign: "center",
            fontFamily: "JetBrains Mono, monospace",
          },
        }}
      />
      <Text size="xs" c="dimmed">
        /
      </Text>
      <Badge
        size="md"
        variant={overspent ? "filled" : "light"}
        color={overspent ? "red" : remaining > 0 ? "green" : "gray"}
        style={{ fontFamily: "JetBrains Mono, monospace" }}
      >
        {total}
      </Badge>
    </Group>
  );
}

interface SkillPointsPanelProps {
  show?: "all" | "pu" | "basic";
}

export const SkillPointsPanel = memo(function SkillPointsPanel({
  show = "all",
}: SkillPointsPanelProps) {
  const level = useCharacterStore((state) => state.character.experience.level);
  const classId = useCharacterStore((state) => state.character.classId);
  const spentPU = useCharacterStore(
    (state) => state.character.experience.spentPU,
  );
  const spentBasicPU = useCharacterStore(
    (state) => state.character.experience.spentBasicPU,
  );
  const updateExperience = useCharacterStore((state) => state.updateExperience);
  const talentFreeBasicPuBonus = useCharacterStore(
    (state) => state.character.talentPointBonuses.freeBasicPu,
  );

  const totalPU = calculateTotalPU(level);
  const classFreeBasicPU = getClassStartingData(classId)?.freePUBasic ?? 0;
  const totalBasicPU = calculateTotalBasicPU(
    level,
    classFreeBasicPU + talentFreeBasicPuBonus,
  );

  const showPU = show === "all" || show === "pu";
  const showBasic = show === "all" || show === "basic";

  return (
    <Group gap="lg" wrap="wrap">
      {showPU ? (
        <PointBlock
          label="PU"
          tooltip="Pula ogólna (5 + 2 na każdy awans, +2 bonus na 10 poziomie)"
          total={totalPU}
          spent={spentPU}
          onSpentChange={(value) => updateExperience({ spentPU: value })}
        />
      ) : null}
      {showBasic ? (
        <PointBlock
          label="PU Podst."
          tooltip="Pula podstawowa (1 na awans, tylko umiejętności podstawowe) + bonus klasowy na start"
          total={totalBasicPU}
          spent={spentBasicPU}
          onSpentChange={(value) => updateExperience({ spentBasicPU: value })}
        />
      ) : null}
    </Group>
  );
});
