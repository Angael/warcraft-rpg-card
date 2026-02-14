import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
} from "@/components/ui/LegendInputGrid";
import { calculateSkillChance } from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import type { Characteristic } from "@/types/enums";
import type { Skill } from "@/types/schemas";
import { Stack, Text, Title } from "@mantine/core";
import { memo, useEffect } from "react";

type SkillCategory = "battle" | "basic" | "advanced";

interface SkillDefinition {
  key: string;
  name: string;
  characteristics: Characteristic[];
  category: SkillCategory;
}

const SKILL_COLUMNS: LegendGridColumn[] = [
  { key: "characteristic", label: "Cecha" },
  { key: "rank", label: "Ranga" },
  { key: "bonus", label: "Bonus" },
  { key: "chance", label: "Szansa" },
  { key: "effect", label: "Efekt" },
];

const BATTLE_SKILLS: SkillDefinition[] = [
  {
    key: "spostrzegawczosc",
    name: "Spostrzegawczość",
    characteristics: ["PER"],
    category: "battle",
  },
  {
    key: "wyczucie-aury",
    name: "Wyczucie Aury",
    characteristics: ["SPT"],
    category: "battle",
  },
  {
    key: "parada",
    name: "Parada",
    characteristics: ["WS"],
    category: "battle",
  },
  { key: "unik", name: "Unik", characteristics: ["AGY"], category: "battle" },
  {
    key: "wytrzymalosc",
    name: "Wytrzymałość",
    characteristics: ["STA"],
    category: "battle",
  },
  {
    key: "koncentracja",
    name: "Koncentracja",
    characteristics: ["SPT"],
    category: "battle",
  },
  {
    key: "ukrycie",
    name: "Ukrycie",
    characteristics: ["AGY"],
    category: "battle",
  },
  {
    key: "sztuki-walki",
    name: "Sztuki Walki",
    characteristics: ["WS"],
    category: "battle",
  },
];

const BASIC_SKILLS: SkillDefinition[] = [
  {
    key: "akrobatyka",
    name: "Akrobatyka",
    characteristics: ["AGY"],
    category: "basic",
  },
  {
    key: "atletyka",
    name: "Atletyka",
    characteristics: ["STR"],
    category: "basic",
  },
  {
    key: "blefowanie",
    name: "Blefowanie",
    characteristics: ["CHA"],
    category: "basic",
  },
  {
    key: "jezdziectwo",
    name: "Jeździectwo",
    characteristics: ["AGY"],
    category: "basic",
  },
  {
    key: "kuglarstwo",
    name: "Kuglarstwo",
    characteristics: ["AGY"],
    category: "basic",
  },
  {
    key: "majsterkowanie",
    name: "Majsterkowanie",
    characteristics: ["AGY", "INT"],
    category: "basic",
  },
  {
    key: "mistycyzm",
    name: "Mistycyzm",
    characteristics: ["INT"],
    category: "basic",
  },
  {
    key: "odgrywanie",
    name: "Odgrywanie & Występy",
    characteristics: ["CHA"],
    category: "basic",
  },
  {
    key: "otwieranie-zamkow",
    name: "Otwieranie zamków",
    characteristics: ["PER"],
    category: "basic",
  },
  {
    key: "pierwsza-pomoc",
    name: "Pierwsza pomoc & Medycyna",
    characteristics: ["INT"],
    category: "basic",
  },
  {
    key: "plywanie",
    name: "Pływanie",
    characteristics: ["STA"],
    category: "basic",
  },
  {
    key: "rekodzielnictwo",
    name: "Rękodzielnictwo",
    characteristics: ["INT"],
    category: "basic",
  },
  {
    key: "przekonywanie",
    name: "Przekonywanie & Dyplomacja",
    characteristics: ["INT", "CHA"],
    category: "basic",
  },
  {
    key: "przeszukiwanie",
    name: "Przeszukiwanie",
    characteristics: ["PER"],
    category: "basic",
  },
  {
    key: "sztuka-przetrwania",
    name: "Sztuka Przetrwania",
    characteristics: ["STA"],
    category: "basic",
  },
  {
    key: "targowanie",
    name: "Targowanie",
    characteristics: ["CHA"],
    category: "basic",
  },
  {
    key: "wiedza-o-swiecie",
    name: "Wiedza o Świecie",
    characteristics: ["INT"],
    category: "basic",
  },
  {
    key: "zastraszanie",
    name: "Zastraszanie & Przesłuchiwanie",
    characteristics: ["CHA", "STR"],
    category: "basic",
  },
  {
    key: "zbieranie-informacji",
    name: "Zbieranie Informacji",
    characteristics: ["CHA", "INT"],
    category: "basic",
  },
  {
    key: "zegluga",
    name: "Żegluga & Nawigacja",
    characteristics: ["PER"],
    category: "basic",
  },
];

const ADVANCED_SKILLS: SkillDefinition[] = [
  {
    key: "mbb",
    name: "Mistrzostwo Broni Białej (MBB)",
    characteristics: [],
    category: "advanced",
  },
  {
    key: "mbs",
    name: "Mistrzostwo Broni Strzeleckiej (MBS)",
    characteristics: [],
    category: "advanced",
  },
  {
    key: "sm",
    name: "Sztuka Magiczna (SM)",
    characteristics: [],
    category: "advanced",
  },
];

const ALL_SKILLS = [...BATTLE_SKILLS, ...BASIC_SKILLS, ...ADVANCED_SKILLS];

const getCharacteristicLabel = (definition: SkillDefinition): string =>
  definition.characteristics.join("/");

const getBonusFromRank = (rank: number): number => rank * 10;

const isBattleSkill = (definition: SkillDefinition): boolean =>
  definition.category === "battle";

export const SkillsTable = memo(function SkillsTable() {
  const skills = useCharacterStore((state) => state.character.skills);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const addSkill = useCharacterStore((state) => state.addSkill);
  const updateSkill = useCharacterStore((state) => state.updateSkill);

  useEffect(() => {
    for (const definition of ALL_SKILLS) {
      const index = skills.findIndex((skill) => skill.name === definition.name);
      const characteristic = getCharacteristicLabel(definition);

      if (index === -1) {
        addSkill({
          name: definition.name,
          characteristic,
          rank: 0,
          bonus: 0,
          isAdvanced: isBattleSkill(definition),
        });
        continue;
      }

      const current = skills[index];
      const normalizedBonus = getBonusFromRank(current.rank);
      const shouldUpdate =
        current.characteristic !== characteristic ||
        current.bonus !== normalizedBonus ||
        current.isAdvanced !== isBattleSkill(definition);

      if (shouldUpdate) {
        updateSkill(index, {
          ...current,
          characteristic,
          bonus: normalizedBonus,
          isAdvanced: isBattleSkill(definition),
        });
      }
    }
  }, [skills, addSkill, updateSkill]);

  const getSkill = (definition: SkillDefinition): Skill | undefined =>
    skills.find((skill) => skill.name === definition.name);

  const updateRank = (definition: SkillDefinition, rank: number) => {
    const index = skills.findIndex((skill) => skill.name === definition.name);
    const normalizedRank = Math.max(0, rank);
    const normalizedBonus = getBonusFromRank(normalizedRank);
    const normalizedSkill: Skill = {
      name: definition.name,
      characteristic: getCharacteristicLabel(definition),
      rank: normalizedRank,
      bonus: normalizedBonus,
      isAdvanced: isBattleSkill(definition),
    };

    if (index === -1) {
      addSkill(normalizedSkill);
      return;
    }

    updateSkill(index, { ...skills[index], ...normalizedSkill });
  };

  const formatChance = (definition: SkillDefinition, rank: number): string => {
    if (definition.characteristics.length === 0) {
      return "—";
    }

    const bonus = getBonusFromRank(rank);
    const values = definition.characteristics.map((characteristic) =>
      calculateSkillChance(
        getCharacteristicTotal(characteristic),
        isBattleSkill(definition),
        bonus,
      ),
    );
    return values.map((value) => value.toFixed(1)).join(" / ");
  };

  const toRows = (definitions: SkillDefinition[]): LegendGridRow[] =>
    definitions.map((definition) => {
      const skill = getSkill(definition);
      const rank = skill?.rank ?? 0;
      const bonus = getBonusFromRank(rank);

      return {
        key: definition.key,
        legendCode: definition.name,
        cells: {
          characteristic: {
            value: getCharacteristicLabel(definition) || "—",
            type: "text",
            readOnly: true,
          },
          rank: {
            value: rank,
            type: "number",
            ariaLabel: `${definition.name} ranga`,
            onChange: (value) => updateRank(definition, Number(value) || 0),
          },
          bonus: {
            value: bonus > 0 ? String(bonus) : "",
            type: "text",
            readOnly: true,
          },
          chance: {
            value: formatChance(definition, rank),
            type: "text",
            readOnly: true,
          },
          effect: {
            value:
              definition.category === "advanced" && bonus > 0
                ? `+${bonus}%`
                : "—",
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
          compact
          highlightLastColumn={false}
        />
      </Stack>

      <Stack gap={6}>
        <Title order={4}>Umiejętności podstawowe</Title>
        <LegendInputGrid
          cornerLabel="Nazwa"
          columns={SKILL_COLUMNS}
          rows={toRows(BASIC_SKILLS)}
          compact
          highlightLastColumn={false}
        />
      </Stack>

      <Stack gap={6}>
        <Title order={4}>Umiejętności zaawansowane</Title>
        <Text size="xs" c="dimmed">
          Bonus obliczany automatycznie jako `Ranga × 10`.
        </Text>
        <LegendInputGrid
          cornerLabel="Nazwa"
          columns={SKILL_COLUMNS}
          rows={toRows(ADVANCED_SKILLS)}
          compact
          highlightLastColumn={false}
        />
      </Stack>
    </Stack>
  );
});
