import {
  SkillBonusBreakdown,
  rankSourceRows,
} from "@/components/shared/skillBreakdown";
/**
 * Why: the skill sheet. Rank, bonus, chance, purchase cap and refunds come from
 * the engine (useDerivedCharacter, #35); a typed rank is turned into bought
 * levels by setSkillRank (domain/character/mutations/resources.ts).
 * Keep out: skill maths (domain/engine/skills.ts).
 */
import type { DerivedSkill } from "@/domain/engine/derive";
import {
  ADVANCED_SKILL_RANK_COSTS,
  BASIC_SKILL_RANK_COSTS,
  BATTLE_SKILL_RANK_COSTS,
} from "@/domain/engine/skills";
import {
  SKILL_REFERENCES,
  type SkillCategory,
  clampSkillRank,
  getSkillBonusForRank,
  getSkillEffectAtRank,
} from "@/lib/skillReferenceData";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import {
  Breakdown,
  type BreakdownRow,
  type LegendGridCell,
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
  Stack,
  Text,
  Tooltip,
} from "@/ui";
import { type ReactNode, memo } from "react";

const SKILL_COLUMNS: LegendGridColumn[] = [
  {
    key: "characteristic",
    label: "Cecha",
    width: "84px",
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
    width: "88px",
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
          <Text
            key={`${reference.id}-preview-${level}`}
            size="xs"
            style={{ lineHeight: 1.2 }}
          >
            <Text
              as="span"
              weight="bold"
              color={unlocked ? "secondary" : "muted"}
            >
              Poziom {level}:
            </Text>
            {showUnlearnedEffects ? (
              <>
                {" "}
                <Text
                  as="span"
                  color={unlocked ? "secondary" : "faint"}
                  size="xs"
                >
                  +{levelBonus} szansy
                </Text>
              </>
            ) : null}
            {levelEffect ? (
              <>
                {showUnlearnedEffects ? " • " : " "}
                <Text as="span" color={unlocked ? "muted" : "faint"} size="xs">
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

const REFUND_REASON: Record<DerivedSkill["refunds"][number]["reason"], string> =
  {
    covered: "ranga już darmowa",
    stranded: "luka poniżej",
  };

/** Rank tooltip: where the rank comes from, bought levels, next price and refunds. */
const describeRank = (
  name: string,
  skill: DerivedSkill,
  labels: Record<string, string>,
): ReactNode => {
  const rows: BreakdownRow[] = rankSourceRows(skill, labels).map((row) => ({
    ...row,
    sub: false,
  }));
  for (const refund of skill.refunds) {
    rows.push({
      label: `Zwrot za poziom ${refund.level} (${REFUND_REASON[refund.reason]})`,
      value: `${refund.pu} PU`,
    });
  }
  const note =
    skill.nextLevelCost !== null
      ? `Następny poziom: ${skill.nextLevelCost} PU`
      : skill.baseRank >= skill.rankCap && rows.length > 0
        ? `Limit zakupu na tym poziomie postaci: ${skill.purchaseCap}`
        : undefined;
  if (rows.length === 0 && !note) return undefined;
  return (
    <Breakdown
      title={name}
      rows={rows}
      total={{ label: "Ranga", value: skill.rank }}
      note={note}
    />
  );
};

interface SkillsTableProps {
  categories?: SkillCategory[];
  showUnlearnedEffects?: boolean;
}

export const SkillsTable = memo(function SkillsTable({
  categories = ["battle", "basic", "advanced"],
  showUnlearnedEffects = false,
}: SkillsTableProps) {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const derived = useDerivedCharacter();
  const setSkillRank = useCharacterStore((state) => state.setSkillRank);
  const labels = derived.modifierLabels;

  const updateRank = (
    reference: (typeof SKILL_REFERENCES)[number],
    rank: number,
  ) => {
    // The engine clamps to what grants, free levels and the cap allow.
    setSkillRank(reference.id, clampSkillRank(reference, rank));
  };

  const rankCell = (
    reference: (typeof SKILL_REFERENCES)[number],
    skill: DerivedSkill,
  ): LegendGridCell => ({
    // The input edits the PU-bought rank; rank modifiers show in the tooltip.
    value: skill.baseRank,
    type: "number",
    min: skill.freeRank,
    max: skill.rankCap,
    ariaLabel: `${reference.name} ranga`,
    description: describeRank(reference.name, skill, labels),
    state: skill.freeRank > 0 ? "granted" : undefined,
    onChange: (value) => updateRank(reference, Number(value) || 0),
  });

  const bonusDescription = (
    reference: (typeof SKILL_REFERENCES)[number],
    skill: DerivedSkill,
  ) =>
    skill.chanceBonus.parts.length > 0 ? (
      <SkillBonusBreakdown
        title={reference.name}
        skill={skill}
        rankBonus={getSkillBonusForRank(reference, skill.rank)}
        labels={labels}
      />
    ) : undefined;

  const toRows = (references: typeof SKILL_REFERENCES): LegendGridRow[] =>
    references.map((reference) => {
      const skill = derived.skills[reference.id] as DerivedSkill;
      const hasChanceBonus = skill.chanceBonus.total !== 0;
      return {
        key: reference.id,
        legendCode: reference.name,
        legendTooltip: reference.description,
        cells: {
          characteristic: {
            value: getCharacteristicLabel(reference) || "—",
            type: "text",
            readOnly: true,
          },
          rank: rankCell(reference, skill),
          bonus: {
            value: skill.bonus !== 0 ? String(skill.bonus) : "",
            type: "text",
            description: bonusDescription(reference, skill),
            state: hasChanceBonus ? "granted" : undefined,
            readOnly: true,
          },
          chance: {
            value:
              skill.chances.length === 0
                ? "—"
                : skill.chances.map((value) => value.toFixed(1)).join(" / "),
            type: "text",
            description:
              skill.chances.length === 0 ? undefined : (
                <SkillBonusBreakdown
                  title={reference.name}
                  skill={skill}
                  rankBonus={getSkillBonusForRank(reference, skill.rank)}
                  labels={labels}
                  chanceFrom={{
                    battle: reference.category === "battle",
                    stats: reference.characteristics.map((stat) => ({
                      stat,
                      value: derived.characteristics[stat].total,
                    })),
                  }}
                />
              ),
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
              skill.rank,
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
      const skill = derived.skills[reference.id] as DerivedSkill;
      return {
        key: reference.id,
        legendCode: reference.name,
        legendTooltip: reference.description,
        cells: {
          rank: rankCell(reference, skill),
          bonus: {
            value: String(skill.bonus),
            type: "text",
            description: bonusDescription(reference, skill),
            readOnly: true,
          },
        },
      };
    });

  const selectedCategories = new Set<SkillCategory>(categories);
  // Phones: what fits the width; effects only when asked for (then the table scrolls sideways).
  const skillColumns = isMobile
    ? SKILL_COLUMNS.filter(
        ({ key }) =>
          key === "rank" ||
          key === "chance" ||
          (key === "effect" && showUnlearnedEffects),
      )
    : SKILL_COLUMNS;
  const minSkillTableWidth =
    isMobile && !showUnlearnedEffects ? "0px" : "620px";
  const legendColumnWidth = isMobile ? "150px" : "190px";
  const showBattle = selectedCategories.has("battle");
  const showBasic = selectedCategories.has("basic");
  const showAdvanced = selectedCategories.has("advanced");

  const refunds = SKILL_REFERENCES.flatMap((reference) =>
    (derived.skills[reference.id]?.refunds ?? []).map((refund) => ({
      name: reference.name,
      ...refund,
    })),
  );
  const refundedPU = refunds.reduce((sum, refund) => sum + refund.pu, 0);

  return (
    <Stack gap="lg">
      {refundedPU > 0 ? (
        <Tooltip
          size="md"
          label={refunds
            .map(
              (refund) =>
                `${refund.name} ${refund.level}: ${refund.pu} PU (${REFUND_REASON[refund.reason]})`,
            )
            .join("\n")}
        >
          <Text size="xs" color="muted" style={{ alignSelf: "flex-start" }}>
            Zwrócono {refundedPU} PU za kupione poziomy, które już nie liczą się
            do rangi.
          </Text>
        </Tooltip>
      ) : null}
      {showBattle ? (
        <Stack gap={6}>
          <LegendInputGrid
            cornerLabel="Nazwa"
            columns={skillColumns}
            rows={toRows(BATTLE_SKILLS)}
            minTableWidth={minSkillTableWidth}
            legendColumnWidth={legendColumnWidth}
          />
          <Text size="xs" color="muted">
            {formatRankCostsCaption(
              BATTLE_SKILL_RANK_COSTS,
              "Każda ranga umiejętności bitewnej",
            )}
          </Text>
        </Stack>
      ) : null}

      {showBasic ? (
        <Stack gap={6}>
          <LegendInputGrid
            cornerLabel="Nazwa"
            columns={skillColumns}
            rows={toRows(BASIC_SKILLS)}
            minTableWidth={minSkillTableWidth}
            legendColumnWidth={legendColumnWidth}
          />
          <Text size="xs" color="muted">
            {formatRankCostsCaption(
              BASIC_SKILL_RANK_COSTS,
              "Każda ranga umiejętności podstawowej",
            )}
          </Text>
        </Stack>
      ) : null}

      {showAdvanced ? (
        <Stack gap={6}>
          <Text size="xs" color="muted">
            Bonus = ranga × 10.
          </Text>
          <LegendInputGrid
            cornerLabel="Nazwa"
            columns={ADVANCED_COLUMNS}
            rows={toAdvancedRows(ADVANCED_SKILLS)}
            minTableWidth={isMobile ? "0px" : "500px"}
            legendColumnWidth={legendColumnWidth}
          />
          <Text size="xs" color="muted">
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
