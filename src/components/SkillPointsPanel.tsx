import { getClassStartingData } from "@/data/starting/classStartingData";
import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import { calculateComputedPUSpending } from "@/lib/puSpending";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTIC_NAMES } from "@/types/enums";
import {
  Badge,
  Button,
  Card,
  Collapse,
  Grid,
  Group,
  Paper,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import { Sparkles } from "lucide-react";
import { memo, useMemo, useState } from "react";

type PoolCardProps = {
  label: string;
  tooltip: string;
  total: number;
  spent: number;
  accent: string;
};

function PoolCard({ label, tooltip, total, spent, accent }: PoolCardProps) {
  const remaining = total - spent;
  const usagePercent = total > 0 ? Math.min(100, (spent / total) * 100) : 0;
  const overspent = remaining < 0;

  return (
    <Paper
      p="md"
      radius="md"
      withBorder
      style={{
        background:
          "linear-gradient(130deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95) 45%, rgba(241,245,249,0.85))",
        borderColor: overspent ? "var(--mantine-color-red-3)" : accent,
      }}
    >
      <Stack gap={8}>
        <Group justify="space-between" align="center">
          <Tooltip label={tooltip} multiline maw={420} withArrow>
            <Text
              fw={700}
              size="sm"
              style={{
                cursor: "help",
                letterSpacing: "0.03em",
                fontFamily: '"Space Grotesk", "Segoe UI", sans-serif',
              }}
            >
              {label}
            </Text>
          </Tooltip>
          <Badge color={overspent ? "red" : "gray"} variant="light" size="sm">
            wykorzystane
          </Badge>
        </Group>

        <Group align="flex-end" gap={12}>
          <Text
            size="2rem"
            fw={800}
            lh={1}
            c={overspent ? "red.7" : "dark.8"}
            style={{
              fontFamily: '"Space Grotesk", "JetBrains Mono", monospace',
            }}
          >
            {remaining}
          </Text>
          <Text size="sm" c="dimmed" pb={5}>
            pozostało
          </Text>
        </Group>

        <Progress
          value={usagePercent}
          size="sm"
          radius="xl"
          color={overspent ? "red" : "blue"}
        />

        <Group justify="space-between">
          <Text
            size="xs"
            c="dimmed"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            użyto: {spent}
          </Text>
          <Text
            size="xs"
            c="dimmed"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            pula: {total}
          </Text>
        </Group>
      </Stack>
    </Paper>
  );
}

interface SkillPointsPanelProps {
  show?: "all" | "pu" | "basic";
  inspectable?: boolean;
  title?: string;
}

export const SkillPointsPanel = memo(function SkillPointsPanel({
  show = "all",
  inspectable = true,
  title,
}: SkillPointsPanelProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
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

  const showPU = show === "all" || show === "pu";
  const showBasic = show === "all" || show === "basic";
  const positiveSkillCosts = computedSpending.details.skills.filter(
    (entry) => entry.paidCost > 0,
  );
  const positiveCharacteristicCosts =
    computedSpending.details.characteristics.filter(
      (entry) => entry.paidCost > 0,
    );
  const freeSkills = computedSpending.details.skills.filter(
    (entry) =>
      entry.rank > 0 && entry.paidCost === 0 && entry.grantedRank >= entry.rank,
  );
  const paidAbilities = computedSpending.details.abilities.filter(
    (entry) => entry.paidCost > 0,
  );
  const freeAbilities = computedSpending.details.abilities.filter(
    (entry) => entry.paidCost === 0 && entry.granted,
  );

  const basicPoolAllocation = useMemo(() => {
    let remainingBasic = totalBasicPU;
    const map: Record<string, { basic: number; general: number }> = {};
    for (const skill of positiveSkillCosts
      .filter((entry) => entry.category === "basic")
      .sort((a, b) => a.skillKey.localeCompare(b.skillKey))) {
      const fromBasic = Math.min(remainingBasic, skill.paidCost);
      const fromGeneral = skill.paidCost - fromBasic;
      map[skill.skillKey] = { basic: fromBasic, general: fromGeneral };
      remainingBasic -= fromBasic;
    }
    return map;
  }, [positiveSkillCosts, totalBasicPU]);

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      style={{
        background:
          "radial-gradient(circle at 6% -12%, rgba(14,165,233,0.08), transparent 45%), linear-gradient(180deg, #ffffff, #f8fafc)",
      }}
    >
      <Stack gap="md">
        <Group justify="space-between" align="center">
          <Group gap="xs" align="center">
            <Sparkles size={16} color="var(--mantine-color-cyan-6)" />
            <Text
              fw={800}
              size="sm"
              style={{ letterSpacing: "0.05em", textTransform: "uppercase" }}
            >
              {title ?? "Rozliczenie punktów"}
            </Text>
          </Group>
          {inspectable ? (
            <Button
              variant="light"
              size="xs"
              onClick={() => setDetailsOpen((open) => !open)}
            >
              {detailsOpen ? "Ukryj szczegóły" : "Pokaż szczegóły"}
            </Button>
          ) : null}
        </Group>

        <SimpleGrid cols={{ base: 1, sm: show === "all" ? 2 : 1 }} spacing="md">
          {showPU ? (
            <PoolCard
              label="PU ogólne"
              tooltip="Pula ogólna (5 + 2 na każdy awans, +2 bonus na 10 poziomie)"
              total={totalPU}
              spent={computedSpending.totalSpentPU}
              accent="var(--mantine-color-blue-3)"
            />
          ) : null}
          {showBasic ? (
            <PoolCard
              label="PU podstawowe"
              tooltip="Pula podstawowa (1 na awans, tylko umiejętności podstawowe) + bonus klasowy na start"
              total={totalBasicPU}
              spent={computedSpending.spentBasicPU}
              accent="var(--mantine-color-teal-3)"
            />
          ) : null}
        </SimpleGrid>

        {inspectable ? (
          <Collapse in={detailsOpen}>
            <Grid gutter="md">
              <Grid.Col span={{ base: 12, md: 6 }}>
                <Stack gap="sm">
                  <Text fw={700} size="sm">
                    Co zużywa PU
                  </Text>

                  {positiveCharacteristicCosts.length === 0 &&
                  positiveSkillCosts.length === 0 &&
                  paidAbilities.length === 0 ? (
                    <Text size="sm" c="dimmed">
                      Brak wydanych punktów.
                    </Text>
                  ) : null}

                  {positiveCharacteristicCosts.map((entry) => (
                    <Group
                      key={`paid-characteristic-${entry.characteristicKey}`}
                      justify="space-between"
                    >
                      <Text size="sm">
                        Cecha:{" "}
                        {CHARACTERISTIC_NAMES[
                          entry.characteristicKey as keyof typeof CHARACTERISTIC_NAMES
                        ] ?? entry.characteristicKey}{" "}
                        (Rozwój: {entry.development})
                      </Text>
                      <Badge variant="light" color="blue">
                        PU: {entry.paidCost}
                      </Badge>
                    </Group>
                  ))}

                  {positiveSkillCosts.map((entry) => {
                    const name =
                      getSkillReferenceByKey(entry.skillKey)?.name ??
                      entry.skillKey;
                    const allocation = basicPoolAllocation[entry.skillKey];
                    const poolText =
                      entry.category === "basic" && allocation
                        ? `PU Podst.: ${allocation.basic}, PU: ${allocation.general}`
                        : `PU: ${entry.paidCost}`;
                    return (
                      <Group
                        key={`paid-skill-${entry.skillKey}`}
                        justify="space-between"
                      >
                        <Text size="sm">
                          Umiejętność: {name} ({entry.rank})
                        </Text>
                        <Badge variant="light" color="blue">
                          {poolText}
                        </Badge>
                      </Group>
                    );
                  })}

                  {paidAbilities.map((entry) => (
                    <Group
                      key={`paid-ability-${entry.abilityId}`}
                      justify="space-between"
                    >
                      <Text size="sm">Zdolność: {entry.name}</Text>
                      <Badge variant="light" color="indigo">
                        PU: {entry.paidCost}
                      </Badge>
                    </Group>
                  ))}
                </Stack>
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <Stack gap="sm">
                  <Text fw={700} size="sm">
                    Co jest darmowe
                  </Text>

                  {freeSkills.length === 0 && freeAbilities.length === 0 ? (
                    <Text size="sm" c="dimmed">
                      Brak darmowych elementów.
                    </Text>
                  ) : null}

                  {freeSkills.map((entry) => {
                    const name =
                      getSkillReferenceByKey(entry.skillKey)?.name ??
                      entry.skillKey;
                    return (
                      <Group
                        key={`free-skill-${entry.skillKey}`}
                        justify="space-between"
                      >
                        <Text size="sm">
                          Umiejętność: {name} ({entry.rank})
                        </Text>
                        <Badge variant="light" color="teal">
                          grant
                        </Badge>
                      </Group>
                    );
                  })}

                  {freeAbilities.map((entry) => (
                    <Group
                      key={`free-ability-${entry.abilityId}`}
                      justify="space-between"
                    >
                      <Text size="sm">Zdolność: {entry.name}</Text>
                      <Badge variant="light" color="teal">
                        grant
                      </Badge>
                    </Group>
                  ))}
                </Stack>
              </Grid.Col>
            </Grid>
          </Collapse>
        ) : null}
      </Stack>
    </Card>
  );
});
