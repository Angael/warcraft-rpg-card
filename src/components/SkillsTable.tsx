import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
} from "@/components/ui/LegendInputGrid";
import { calculateSkillChance } from "@/lib/calculations";
import {
  ADVANCED_SKILL_RANK_COSTS,
  BASIC_SKILL_RANK_COSTS,
  BATTLE_SKILL_RANK_COSTS,
} from "@/lib/puSpending";
import {
  SKILL_REFERENCES,
  type SkillCategory,
  clampSkillRank,
  getMaxRankForLevel,
  getSkillBonusForRank,
  getSkillEffectAtRank,
  getSkillRankByKey,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { Stack, Text, Title } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { memo } from "react";

const SKILL_COLUMNS: LegendGridColumn[] = [
  {
    key: "characteristic",
    label: "Cecha",
    width: "90px",
  },
  {
    key: "rank",
    label: "Ranga",
    variant: "numeric",
  },
  {
    key: "bonus",
    label: "Bonus",
    variant: "numeric",
  },
  {
    key: "chance",
    label: "Szansa",
    variant: "priority",
    width: "96px",
  },
  {
    key: "effect",
    label: "Efekt",
    align: "left",
  },
];

const ADVANCED_COLUMNS: LegendGridColumn[] = [
  {
    key: "rank",
    label: "Ranga",
    variant: "numeric",
  },
  {
    key: "bonus",
    label: "Bonus",
    variant: "priority",
    width: "80px",
  },
];

const getCharacteristicLabel = (
  skill: (typeof SKILL_REFERENCES)[number],
): string => skill.characteristics.join("/");

const BATTLE_SKILLS = SKILL_REFERENCES.filter(
  (skill) => skill.category === "battle",
);
const BASIC_SKILLS = SKILL_REFERENCES.filter(
  (skill) => skill.category === "basic",
);
const ADVANCED_SKILLS = SKILL_REFERENCES.filter(
  (skill) => skill.category === "advanced",
);

const renderEffectPreview = (
  reference: (typeof SKILL_REFERENCES)[number],
  currentRank: number,
  showUnlearnedEffects: boolean,
) => {
  const maxRank = Math.max(0, reference.bonusByRank.length - 1);
  const levels = Array.from({ length: maxRank }, (_, index) => index + 1)
    .map((level) => {
      const levelBonus = getSkillBonusForRank(reference, level);
      const levelEffect = getSkillEffectAtRank(reference, level);
      const unlocked = level <= currentRank;
      return { level, levelBonus, levelEffect, unlocked };
    })
    .filter((item) => {
      if (showUnlearnedEffects) {
        return true;
      }
      return item.unlocked && item.levelEffect.trim() !== "";
    });

  if (levels.length === 0) return null;

  return (
    <Stack gap={1}>
      {levels.map(({ level, levelBonus, levelEffect, unlocked }) => {
        return (
          <Text key={`${reference.key}-preview-${level}`} size="xs" lh={1.2}>
            <Text span fw={700} c={unlocked ? "gray.8" : "gray.6"}>
              Poziom {level}:
            </Text>
            {showUnlearnedEffects ? (
              <>
                {" "}
                <Text span c={unlocked ? "gray.7" : "gray.5"} size="xs">
                  +{levelBonus} szansy
                </Text>
              </>
            ) : null}
            {levelEffect ? (
              <>
                {showUnlearnedEffects ? " • " : " "}
                <Text span c={unlocked ? "gray.6" : "gray.5"} size="xs">
                  {levelEffect}
                </Text>
              </>
            ) : null}
          </Text>
        );
      })}
    </Stack>
  );
};

const formatRankCostsCaption = (
  costs: readonly number[],
  label: string,
): string => {
  const steps = costs
    .map((cost, index) => `[${index + 1} Ranga: ${cost} PU]`)
    .join(", ");
  return `${label} kosztuje: ${steps}.`;
};

interface SkillsTableProps {
  categories?: SkillCategory[];
  showSectionTitles?: boolean;
  showUnlearnedEffects?: boolean;
}

export const SkillsTable = memo(function SkillsTable({
  categories = ["battle", "basic", "advanced"],
  showSectionTitles = true,
  showUnlearnedEffects = false,
}: SkillsTableProps) {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const skills = useCharacterStore((state) => state.character.skills);
  const skillChanceBonusesByKey = useCharacterStore(
    (state) => state.character.skillChanceBonusesByKey,
  );
  const skillRankGrantsByKey = useCharacterStore(
    (state) => state.character.grantLedger.skillRankGrantsByKey,
  );
  const level = useCharacterStore((state) => state.character.experience.level);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const setSkillRank = useCharacterStore((state) => state.setSkillRank);

  const getGrantedRank = (skillKey: string): number => {
    const grantsBySource = skillRankGrantsByKey[skillKey] ?? {};
    return Object.values(grantsBySource).reduce(
      (max, value) => Math.max(max, Math.max(0, Math.floor(value))),
      0,
    );
  };

  const updateRank = (
    reference: (typeof SKILL_REFERENCES)[number],
    rank: number,
  ) => {
    const normalizedRank = clampSkillRank(reference, rank);
    setSkillRank(reference.key, normalizedRank);
  };

  const formatChance = (
    reference: (typeof SKILL_REFERENCES)[number],
    bonus: number,
  ): string => {
    if (reference.characteristics.length === 0) {
      return "—";
    }

    const values = reference.characteristics.map((characteristic) =>
      calculateSkillChance(
        getCharacteristicTotal(characteristic),
        reference.category === "battle",
        bonus,
      ),
    );
    return values.map((value) => value.toFixed(1)).join(" / ");
  };

  const toRows = (references: typeof SKILL_REFERENCES): LegendGridRow[] =>
    references.map((reference) => {
      const rank = clampSkillRank(
        reference,
        getSkillRankByKey(skills, reference.key),
      );
      const grantedRank = getGrantedRank(reference.key);
      const effectiveRank = Math.max(rank, grantedRank);
      const rankBonus = getSkillBonusForRank(reference, effectiveRank);
      const hiddenBonus = skillChanceBonusesByKey[reference.key] ?? 0;
      const bonus = rankBonus + hiddenBonus;
      const maxRank = getMaxRankForLevel(reference.category, level);
      return {
        key: reference.key,
        legendCode: reference.name,
        legendTooltip: reference.description,
        cells: {
          characteristic: {
            value: getCharacteristicLabel(reference) || "—",
            type: "text",
            readOnly: true,
          },
          rank: {
            value: effectiveRank,
            type: "number",
            min: grantedRank,
            max: maxRank,
            ariaLabel: `${reference.name} ranga`,
            description:
              grantedRank > 0
                ? `Ta umiejętność ma grant do rangi ${grantedRank}.`
                : undefined,
            state: grantedRank > 0 ? "granted" : undefined,
            onChange: (value) =>
              updateRank(reference, Math.max(grantedRank, Number(value) || 0)),
          },
          bonus: {
            value: bonus !== 0 ? String(bonus) : "",
            type: "text",
            description: hiddenBonus
              ? `Postać ma dodatkowy bonus +${hiddenBonus}.`
              : undefined,
            state: hiddenBonus ? "granted" : undefined,
            readOnly: true,
          },
          chance: {
            value: formatChance(reference, bonus),
            type: "text",
            readOnly: true,
          },
          effect: {
            value: "",
            type: "text",
            ariaLabel: `${reference.name} efekt`,
            readOnly: true,
            multiline: true,
            render: renderEffectPreview(
              reference,
              effectiveRank,
              showUnlearnedEffects,
            ),
          },
        },
      };
    });

  const toAdvancedRows = (
    references: typeof SKILL_REFERENCES,
  ): LegendGridRow[] =>
    references.map((reference) => {
      const rank = clampSkillRank(
        reference,
        getSkillRankByKey(skills, reference.key),
      );
      const grantedRank = getGrantedRank(reference.key);
      const effectiveRank = Math.max(rank, grantedRank);
      const rankBonus = getSkillBonusForRank(reference, effectiveRank);
      const hiddenBonus = skillChanceBonusesByKey[reference.key] ?? 0;
      const bonus = rankBonus + hiddenBonus;
      const maxRank = getMaxRankForLevel(reference.category, level);

      return {
        key: reference.key,
        legendCode: reference.name,
        legendTooltip: reference.description,
        cells: {
          rank: {
            value: effectiveRank,
            type: "number",
            min: grantedRank,
            max: maxRank,
            ariaLabel: `${reference.name} ranga`,
            description:
              grantedRank > 0
                ? `Ta umiejętność ma grant do rangi ${grantedRank}.`
                : undefined,
            state: grantedRank > 0 ? "granted" : undefined,
            onChange: (value) =>
              updateRank(reference, Math.max(grantedRank, Number(value) || 0)),
          },
          bonus: {
            value: String(bonus),
            type: "text",
            readOnly: true,
          },
        },
      };
    });

  const selectedCategories = new Set<SkillCategory>(categories);
  const skillColumns = isMobile
    ? SKILL_COLUMNS.filter((column) => column.key !== "bonus")
    : SKILL_COLUMNS;
  const showBattle = selectedCategories.has("battle");
  const showBasic = selectedCategories.has("basic");
  const showAdvanced = selectedCategories.has("advanced");

  return (
    <Stack gap="lg">
      {showBattle ? (
        <Stack gap={6}>
          {showSectionTitles ? (
            <Title order={4}>Umiejętności bitewne</Title>
          ) : null}
          <LegendInputGrid
            cornerLabel="Nazwa"
            columns={skillColumns}
            rows={toRows(BATTLE_SKILLS)}
            density="responsive"
            minTableWidth="620px"
            legendColumnWidth="190px"
          />
          <Text size="xs" c="dimmed">
            {formatRankCostsCaption(
              BATTLE_SKILL_RANK_COSTS,
              "Każda ranga umiejętności bitewnej",
            )}
          </Text>
        </Stack>
      ) : null}

      {showBasic ? (
        <Stack gap={6}>
          {showSectionTitles ? (
            <Title order={4}>Umiejętności podstawowe</Title>
          ) : null}
          <LegendInputGrid
            cornerLabel="Nazwa"
            columns={skillColumns}
            rows={toRows(BASIC_SKILLS)}
            density="responsive"
            minTableWidth="620px"
            legendColumnWidth="190px"
          />
          <Text size="xs" c="dimmed">
            {formatRankCostsCaption(
              BASIC_SKILL_RANK_COSTS,
              "Każda ranga umiejętności podstawowej",
            )}
          </Text>
        </Stack>
      ) : null}

      {showAdvanced ? (
        <Stack gap={6}>
          {showSectionTitles ? (
            <Title order={4}>Umiejętności zaawansowane</Title>
          ) : null}
          <Text size="xs" c="dimmed">
            Bonus = ranga × 10.
          </Text>
          <LegendInputGrid
            cornerLabel="Nazwa"
            columns={ADVANCED_COLUMNS}
            rows={toAdvancedRows(ADVANCED_SKILLS)}
            density="responsive"
            minTableWidth="500px"
            legendColumnWidth="190px"
          />
          <Text size="xs" c="dimmed">
            {formatRankCostsCaption(
              ADVANCED_SKILL_RANK_COSTS,
              "Każda ranga umiejętności zaawansowanej",
            )}
          </Text>
        </Stack>
      ) : null}
    </Stack>
  );
});
