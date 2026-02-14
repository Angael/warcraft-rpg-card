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
  getSkillBonusForRank,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import type { Skill } from "@/types/schemas";
import { Stack, Text, Title } from "@mantine/core";
import { memo, useEffect } from "react";

const SKILL_COLUMNS: LegendGridColumn[] = [
  {
    key: "characteristic",
    label: "Cecha",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 6)",
      cellColorToken: "var(--mantine-color-gray-7)",
      cellFontWeightToken: "600",
      readOnlyColorToken: "var(--mantine-color-gray-7)",
      readOnlyBackgroundToken: "var(--mantine-color-gray-0)",
    },
  },
  {
    key: "rank",
    label: "Ranga",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2.5)",
      cellFontWeightToken: "700",
    },
  },
  {
    key: "bonus",
    label: "Bonus",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2.5)",
      headerBackgroundToken: "var(--mantine-color-cyan-1)",
      headerColorToken: "var(--mantine-color-cyan-9)",
      readOnlyColorToken: "var(--mantine-color-cyan-8)",
      readOnlyBackgroundToken: "var(--mantine-color-cyan-0)",
      readOnlyFontWeightToken: "800",
    },
  },
  {
    key: "chance",
    label: "Szansa",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 3.25)",
      headerBackgroundToken: "var(--mantine-color-blue-1)",
      headerColorToken: "var(--mantine-color-blue-9)",
      readOnlyColorToken: "var(--mantine-color-blue-9)",
      readOnlyBackgroundToken: "var(--mantine-color-blue-0)",
      readOnlyFontWeightToken: "800",
    },
  },
  {
    key: "effect",
    label: "Efekt",
    style: {
      cellColorToken: "var(--mantine-color-gray-8)",
      cellFontSizeToken: "var(--mantine-font-size-sm)",
      cellFontWeightToken: "500",
    },
  },
];

const ADVANCED_COLUMNS: LegendGridColumn[] = [
  {
    key: "rank",
    label: "Ranga",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2.5)",
      cellFontWeightToken: "700",
    },
  },
  {
    key: "bonus",
    label: "Bonus",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 2.5)",
      headerBackgroundToken: "var(--mantine-color-cyan-1)",
      headerColorToken: "var(--mantine-color-cyan-9)",
      readOnlyColorToken: "var(--mantine-color-cyan-8)",
      readOnlyBackgroundToken: "var(--mantine-color-cyan-0)",
      readOnlyFontWeightToken: "800",
    },
  },
  {
    key: "cost",
    label: "Koszt",
    style: {
      widthToken: "calc(var(--mantine-spacing-xl) * 3.25)",
      headerBackgroundToken: "var(--mantine-color-orange-1)",
      headerColorToken: "var(--mantine-color-orange-9)",
      readOnlyColorToken: "var(--mantine-color-orange-9)",
      readOnlyBackgroundToken: "var(--mantine-color-orange-0)",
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

export const SkillsTable = memo(function SkillsTable() {
  const skills = useCharacterStore((state) => state.character.skills);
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
          effect: "",
          description: reference.description,
          category: reference.category,
        });
        continue;
      }

      const current = skills[index];
      const normalizedRank = clampSkillRank(reference, current.rank);
      const normalizedBonus = getSkillBonusForRank(reference, normalizedRank);
      const shouldUpdate =
        current.characteristic !== characteristic ||
        current.rank !== normalizedRank ||
        current.bonus !== normalizedBonus ||
        current.isAdvanced !== isBattleSkill(reference.category) ||
        current.category !== reference.category ||
        current.description !== reference.description;

      if (shouldUpdate) {
        updateSkill(index, {
          ...current,
          characteristic,
          rank: normalizedRank,
          bonus: normalizedBonus,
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
    const normalizedSkill: Skill = {
      name: reference.name,
      characteristic: getCharacteristicLabel(reference),
      rank: normalizedRank,
      bonus: normalizedBonus,
      isAdvanced: isBattleSkill(reference.category),
      effect: "",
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
      effect: skills[index].effect,
    });
  };

  const updateEffect = (
    reference: (typeof SKILL_REFERENCES)[number],
    effect: string,
  ) => {
    const index = skills.findIndex((skill) => skill.name === reference.name);
    if (index === -1) return;
    updateSkill(index, { ...skills[index], effect });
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
            value: skill?.effect ?? "",
            type: "text",
            ariaLabel: `${reference.name} efekt`,
            onChange: (value) => updateEffect(reference, String(value)),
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
      const cost = rank * 2;

      return {
        key: reference.key,
        legendCode: reference.name,
        legendTooltip: skill?.description || reference.description,
        cells: {
          rank: {
            value: rank,
            type: "number",
            ariaLabel: `${reference.name} ranga`,
            onChange: (value) => updateRank(reference, Number(value) || 0),
          },
          bonus: {
            value: String(bonus),
            type: "text",
            readOnly: true,
          },
          cost: {
            value: `${cost} PU`,
            type: "text",
            readOnly: true,
          },
        },
      };
    });

  return (
    <Stack gap="lg">
      <Stack gap={6}>
        <Title order={4}>Umiejętności bitewne</Title>
        <LegendInputGrid
          cornerLabel="Nazwa"
          columns={SKILL_COLUMNS}
          rows={toRows(BATTLE_SKILLS)}
          rowHeightToken="calc(var(--mantine-spacing-xl) * 1.5)"
          headerFontSizeToken="var(--mantine-font-size-xs)"
          minTableWidthToken="780px"
          legendColumnWidthToken="240px"
        />
      </Stack>

      <Stack gap={6}>
        <Title order={4}>Umiejętności podstawowe</Title>
        <LegendInputGrid
          cornerLabel="Nazwa"
          columns={SKILL_COLUMNS}
          rows={toRows(BASIC_SKILLS)}
          rowHeightToken="calc(var(--mantine-spacing-xl) * 1.5)"
          headerFontSizeToken="var(--mantine-font-size-xs)"
          minTableWidthToken="780px"
          legendColumnWidthToken="240px"
        />
      </Stack>

      <Stack gap={6}>
        <Title order={4}>Umiejętności zaawansowane</Title>
        <Text size="xs" c="dimmed">
          Bonus = ranga × 10, koszt = 2 PU za każdą rangę.
        </Text>
        <LegendInputGrid
          cornerLabel="Nazwa"
          columns={ADVANCED_COLUMNS}
          rows={toAdvancedRows(ADVANCED_SKILLS)}
          rowHeightToken="calc(var(--mantine-spacing-xl) * 1.5)"
          headerFontSizeToken="var(--mantine-font-size-xs)"
          minTableWidthToken="680px"
          legendColumnWidthToken="240px"
        />
      </Stack>
    </Stack>
  );
});
