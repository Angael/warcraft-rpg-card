import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
} from "@/components/ui/LegendInputGrid";
import { calculateSkillChance } from "@/lib/calculations";
import {
  SKILL_REFERENCES,
  type SkillCategory,
  clampSkillRank,
  getMaxRankForLevel,
  getSkillBonusForRank,
  getSkillEffectAtRank,
  getSkillEffectForRank,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import type { Skill } from "@/types/schemas";
import { Stack, Text, Title } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { memo, useEffect } from "react";

const SKILL_COLUMNS: LegendGridColumn[] = [
  {
    key: "characteristic",
    label: "Cecha",
    style: {
      widthToken: "calc(var(--mantine-spacing-md) * 3.6)",
      cellColorToken: "var(--mantine-color-gray-7)",
      cellFontSizeToken: "var(--mantine-font-size-xs)",
      cellFontWeightToken: "600",
      readOnlyColorToken: "var(--mantine-color-gray-7)",
      readOnlyFontSizeToken: "var(--mantine-font-size-xs)",
      readOnlyBackgroundToken: "var(--mantine-color-gray-0)",
    },
  },
  {
    key: "rank",
    label: "Ranga",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 1.5)",
      cellFontSizeToken: "var(--mantine-font-size-xs)",
      cellFontWeightToken: "700",
    },
  },
  {
    key: "bonus",
    label: "Bonus",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2)",
      headerBackgroundToken: "var(--mantine-color-cyan-1)",
      headerColorToken: "var(--mantine-color-cyan-9)",
      readOnlyColorToken: "var(--mantine-color-cyan-8)",
      readOnlyFontSizeToken: "var(--mantine-font-size-xs)",
      readOnlyBackgroundToken: "var(--mantine-color-cyan-0)",
      readOnlyFontWeightToken: "800",
    },
  },
  {
    key: "chance",
    label: "Szansa",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2.8)",
      headerBackgroundToken: "var(--mantine-color-blue-1)",
      headerColorToken: "var(--mantine-color-blue-9)",
      readOnlyColorToken: "var(--mantine-color-blue-9)",
      readOnlyFontSizeToken: "var(--mantine-font-size-xs)",
      readOnlyBackgroundToken: "var(--mantine-color-blue-0)",
      readOnlyFontWeightToken: "800",
    },
  },
  {
    key: "effect",
    label: "Efekt",
    style: {
      cellColorToken: "var(--mantine-color-gray-8)",
      cellFontSizeToken: "var(--mantine-font-size-xs)",
      cellFontWeightToken: "500",
      readOnlyFontSizeToken: "var(--mantine-font-size-xs)",
    },
  },
];

const ADVANCED_COLUMNS: LegendGridColumn[] = [
  {
    key: "rank",
    label: "Ranga",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2)",
      cellFontSizeToken: "var(--mantine-font-size-xs)",
      cellFontWeightToken: "700",
    },
  },
  {
    key: "bonus",
    label: "Bonus",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2)",
      headerBackgroundToken: "var(--mantine-color-cyan-1)",
      headerColorToken: "var(--mantine-color-cyan-9)",
      readOnlyColorToken: "var(--mantine-color-cyan-8)",
      readOnlyFontSizeToken: "var(--mantine-font-size-xs)",
      readOnlyBackgroundToken: "var(--mantine-color-cyan-0)",
      readOnlyFontWeightToken: "800",
    },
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

const isBattleSkill = (category: SkillCategory): boolean =>
  category === "battle";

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
  const level = useCharacterStore((state) => state.character.experience.level);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const addSkill = useCharacterStore((state) => state.addSkill);
  const updateSkill = useCharacterStore((state) => state.updateSkill);

  useEffect(() => {
    for (const reference of SKILL_REFERENCES) {
      const index = skills.findIndex((skill) => skill.name === reference.name);
      const characteristic = getCharacteristicLabel(reference);

      if (index === -1) {
        addSkill({
          name: reference.name,
          characteristic,
          rank: 0,
          bonus: 0,
          isAdvanced: isBattleSkill(reference.category),
          effect: getSkillEffectForRank(reference, 0),
          description: reference.description,
          category: reference.category,
        });
        continue;
      }

      const current = skills[index];
      const normalizedRank = clampSkillRank(reference, current.rank);
      const normalizedBonus = getSkillBonusForRank(reference, normalizedRank);
      const normalizedEffect = getSkillEffectForRank(reference, normalizedRank);
      const shouldUpdate =
        current.characteristic !== characteristic ||
        current.rank !== normalizedRank ||
        current.bonus !== normalizedBonus ||
        current.effect !== normalizedEffect ||
        current.isAdvanced !== isBattleSkill(reference.category) ||
        current.category !== reference.category ||
        current.description !== reference.description;

      if (shouldUpdate) {
        updateSkill(index, {
          ...current,
          characteristic,
          rank: normalizedRank,
          bonus: normalizedBonus,
          effect: normalizedEffect,
          isAdvanced: isBattleSkill(reference.category),
          category: reference.category,
          description: reference.description,
        });
      }
    }
  }, [skills, addSkill, updateSkill]);

  const getSkill = (name: string): Skill | undefined =>
    skills.find((skill) => skill.name === name);

  const updateRank = (
    reference: (typeof SKILL_REFERENCES)[number],
    rank: number,
  ) => {
    const index = skills.findIndex((skill) => skill.name === reference.name);
    const normalizedRank = clampSkillRank(reference, rank);
    const normalizedBonus = getSkillBonusForRank(reference, normalizedRank);
    const normalizedEffect = getSkillEffectForRank(reference, normalizedRank);
    const normalizedSkill: Skill = {
      name: reference.name,
      characteristic: getCharacteristicLabel(reference),
      rank: normalizedRank,
      bonus: normalizedBonus,
      isAdvanced: isBattleSkill(reference.category),
      effect: normalizedEffect,
      description: reference.description,
      category: reference.category,
    };

    if (index === -1) {
      addSkill(normalizedSkill);
      return;
    }

    updateSkill(index, {
      ...skills[index],
      ...normalizedSkill,
    });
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
        isBattleSkill(reference.category),
        bonus,
      ),
    );
    return values.map((value) => value.toFixed(1)).join(" / ");
  };

  const toRows = (references: typeof SKILL_REFERENCES): LegendGridRow[] =>
    references.map((reference) => {
      const skill = getSkill(reference.name);
      const rank = clampSkillRank(reference, skill?.rank ?? 0);
      const bonus = getSkillBonusForRank(reference, rank);
      const maxRank = getMaxRankForLevel(reference.category, level);

      return {
        key: reference.key,
        legendCode: reference.name,
        legendTooltip: skill?.description || reference.description,
        cells: {
          characteristic: {
            value: getCharacteristicLabel(reference) || "—",
            type: "text",
            readOnly: true,
          },
          rank: {
            value: rank,
            type: "number",
            min: 0,
            max: maxRank,
            ariaLabel: `${reference.name} ranga`,
            onChange: (value) => updateRank(reference, Number(value) || 0),
          },
          bonus: {
            value: bonus > 0 ? String(bonus) : "",
            type: "text",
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
            render: renderEffectPreview(reference, rank, showUnlearnedEffects),
          },
        },
      };
    });

  const toAdvancedRows = (
    references: typeof SKILL_REFERENCES,
  ): LegendGridRow[] =>
    references.map((reference) => {
      const skill = getSkill(reference.name);
      const rank = clampSkillRank(reference, skill?.rank ?? 0);
      const bonus = getSkillBonusForRank(reference, rank);
      const maxRank = getMaxRankForLevel(reference.category, level);

      return {
        key: reference.key,
        legendCode: reference.name,
        legendTooltip: skill?.description || reference.description,
        cells: {
          rank: {
            value: rank,
            type: "number",
            min: 0,
            max: maxRank,
            ariaLabel: `${reference.name} ranga`,
            onChange: (value) => updateRank(reference, Number(value) || 0),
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
            rowHeightToken="calc(var(--mantine-spacing-xl) * 1.2)"
            headerFontSizeToken="0.68rem"
            minTableWidthToken="640px"
            legendColumnWidthToken="190px"
            legendCodeTextSize="sm"
            legendNameTextSize="xs"
          />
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
            rowHeightToken="calc(var(--mantine-spacing-xl) * 1.2)"
            headerFontSizeToken="0.68rem"
            minTableWidthToken="640px"
            legendColumnWidthToken="190px"
            legendCodeTextSize="sm"
            legendNameTextSize="xs"
          />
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
            rowHeightToken="calc(var(--mantine-spacing-xl) * 1.2)"
            headerFontSizeToken="0.68rem"
            minTableWidthToken="540px"
            legendColumnWidthToken="190px"
            legendCodeTextSize="sm"
            legendNameTextSize="xs"
          />
        </Stack>
      ) : null}
    </Stack>
  );
});
