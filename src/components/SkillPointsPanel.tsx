import { getClassStartingData } from "@/data/starting/classStartingData";
import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import {
  allocatePUSpendingToPools,
  calculateComputedPUSpending,
} from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Group, Text, Tooltip } from "@mantine/core";
import { memo } from "react";

type PointBlockProps = {
  label: string;
  tooltip: string;
  total: number;
  computedSpent: number;
};

function PointBlock({ label, tooltip, total, computedSpent }: PointBlockProps) {
  const computedRemaining = total - computedSpent;
  const overspent = computedRemaining < 0;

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
      <Text size="xs" c="dimmed">
        wykorzystane
      </Text>
      <Badge
        size="md"
        variant={overspent ? "filled" : "light"}
        color={overspent ? "red" : computedRemaining > 0 ? "green" : "gray"}
        style={{ fontFamily: "JetBrains Mono, monospace" }}
      >
        {computedSpent}
      </Badge>
      <Text size="xs" c="dimmed">
        /
      </Text>
      <Badge
        size="md"
        variant="light"
        color={overspent ? "red" : "gray"}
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
  const character = useCharacterStore((state) => state.character);
  const talentFreeBasicPuBonus = useCharacterStore(
    (state) => state.character.talentPointBonuses.freeBasicPu,
  );

  const totalPU = calculateTotalPU(level);
  const classFreeBasicPU = getClassStartingData(classId)?.freePUBasic ?? 0;
  const totalBasicPU = calculateTotalBasicPU(
    level,
    classFreeBasicPU + talentFreeBasicPuBonus,
  );
  const computedSpending = calculateComputedPUSpending(character);
  const allocatedSpending = allocatePUSpendingToPools(
    computedSpending,
    totalBasicPU,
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
          computedSpent={allocatedSpending.spentPU}
        />
      ) : null}
      {showBasic ? (
        <PointBlock
          label="PU Podst."
          tooltip="Pula podstawowa (1 na awans, tylko umiejętności podstawowe) + bonus klasowy na start"
          total={totalBasicPU}
          computedSpent={allocatedSpending.spentBasicPU}
        />
      ) : null}
    </Group>
  );
});
