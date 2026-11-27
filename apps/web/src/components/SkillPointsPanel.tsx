import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import { getClassStartingData } from "@/lib/classStartingData";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { calculateComputedPUSpending } from "@/lib/puSpending";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTIC_NAMES } from "@/types/enums";
import {
  Badge,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Tooltip,
} from "@/ui";
import { Collapse, Grid, Progress } from "@mantine/core";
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
    <Card
      surface="inset"
      padding="md"
      style={{
        background:
          "linear-gradient(130deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95) 45%, rgba(241,245,249,0.85))",
        borderColor: overspent ? "var(--mantine-color-red-3)" : accent,
      }}
    >
      <Stack gap={6}>
        <Group justify="space-between" align="center">
          <Tooltip label={tooltip} width={420}>
            <Text
              weight="bold"
              size="sm"
              style={{
                cursor: "help",
                letterSpacing: "0.03em",
              }}
            >
              {label}
            </Text>
          </Tooltip>
        </Group>

        <Group align="flex-end" gap={10}>
          <Text
            weight="black"
            color={overspent ? "danger" : "default"}
            style={{ fontSize: "1.7rem", lineHeight: 1 }}
          >
            {remaining}
          </Text>
          <Text size="sm" color="muted" style={{ paddingBottom: 5 }}>
            pozostało
          </Text>
          <Text size="xs" color="muted" style={{ paddingBottom: 6 }}>
            pula: {total}
          </Text>
        </Group>

        <Progress
          value={usagePercent}
          size="sm"
          radius="xl"
          color={overspent ? "red" : "blue"}
        />

        <Text size="xs" color="muted">
          wydano: {spent}
        </Text>
      </Stack>
    </Card>
  );
}

interface SkillPointsPanelProps {
  show?: "all" | "pu" | "basic";
  inspectable?: boolean;
  detailsOpen?: boolean;
  onToggleDetails?: () => void;
  showDetailsToggle?: boolean;
}

export const SkillPointsPanel = memo(function SkillPointsPanel({
  show = "all",
  inspectable = true,
  detailsOpen,
  onToggleDetails,
  showDetailsToggle = true,
}: SkillPointsPanelProps) {
  const [uncontrolledDetailsOpen, setUncontrolledDetailsOpen] = useState(false);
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
  const paidAlchemyRecipes = computedSpending.details.alchemyRecipes.filter(
    (entry) => entry.paidCost > 0,
  );
  const freeAbilities = computedSpending.details.abilities.filter(
    (entry) => entry.paidCost === 0 && entry.granted,
  );
  const freeAlchemyRecipes = computedSpending.details.alchemyRecipes.filter(
    (entry) => entry.isFree,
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

  const isDetailsOpen = detailsOpen ?? uncontrolledDetailsOpen;
  const handleToggleDetails = () => {
    if (onToggleDetails) {
      onToggleDetails();
      return;
    }
    setUncontrolledDetailsOpen((open) => !open);
  };

  return (
    <Stack gap="md">
      {inspectable && showDetailsToggle ? (
        <Group justify="flex-end">
          <Button variant="light" size="xs" onClick={handleToggleDetails}>
            {isDetailsOpen ? "Ukryj szczegóły" : "Pokaż szczegóły"}
          </Button>
        </Group>
      ) : null}

      <SimpleGrid
        minColWidth={show === "all" ? 260 : undefined}
        fill
        spacing="md"
      >
        {showPU ? (
          <PoolCard
            label="PU ogólne"
            tooltip={GAME_TOOLTIPS.puOgolne}
            total={totalPU}
            spent={computedSpending.totalSpentPU}
            accent="var(--mantine-color-blue-3)"
          />
        ) : null}
        {showBasic ? (
          <PoolCard
            label="PU podstawowe"
            tooltip={GAME_TOOLTIPS.puPodstawowe}
            total={totalBasicPU}
            spent={computedSpending.spentBasicPU}
            accent="var(--mantine-color-teal-3)"
          />
        ) : null}
      </SimpleGrid>

      {inspectable ? (
        <Collapse in={isDetailsOpen}>
          <Grid gutter="md">
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap="sm">
                <Text weight="bold" size="sm">
                  Co zużywa PU
                </Text>

                {positiveCharacteristicCosts.length === 0 &&
                positiveSkillCosts.length === 0 &&
                paidAbilities.length === 0 &&
                paidAlchemyRecipes.length === 0 ? (
                  <Text size="sm" color="muted">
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
                    <Badge variant="light" tone="info">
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
                      <Badge variant="light" tone="info">
                        {poolText}
                      </Badge>
                    </Group>
                  );
                })}

                {paidAbilities.map((entry) => (
                  <Group
                    key={`paid-ability-${entry.abilityKey}`}
                    justify="space-between"
                  >
                    <Text size="sm">Zdolność: {entry.name}</Text>
                    <Badge variant="light" tone="info">
                      PU: {entry.paidCost}
                    </Badge>
                  </Group>
                ))}

                {paidAlchemyRecipes.map((entry) => (
                  <Group
                    key={`paid-alchemy-recipe-${entry.recipeId}`}
                    justify="space-between"
                  >
                    <Text size="sm">Receptura: {entry.name}</Text>
                    <Badge variant="light" tone="accent">
                      PU: {entry.paidCost}
                    </Badge>
                  </Group>
                ))}
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap="sm">
                <Text weight="bold" size="sm">
                  Co jest darmowe
                </Text>

                {freeSkills.length === 0 &&
                freeAbilities.length === 0 &&
                freeAlchemyRecipes.length === 0 ? (
                  <Text size="sm" color="muted">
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
                      <Badge variant="light" tone="success">
                        grant
                      </Badge>
                    </Group>
                  );
                })}

                {freeAbilities.map((entry) => (
                  <Group
                    key={`free-ability-${entry.abilityKey}`}
                    justify="space-between"
                  >
                    <Text size="sm">Zdolność: {entry.name}</Text>
                    <Badge variant="light" tone="success">
                      grant
                    </Badge>
                  </Group>
                ))}

                {freeAlchemyRecipes.map((entry) => (
                  <Group
                    key={`free-alchemy-recipe-${entry.recipeId}`}
                    justify="space-between"
                  >
                    <Text size="sm">Receptura: {entry.name}</Text>
                    <Badge variant="light" tone="success">
                      0 PU
                    </Badge>
                  </Group>
                ))}
              </Stack>
            </Grid.Col>
          </Grid>
        </Collapse>
      ) : null}
    </Stack>
  );
});
