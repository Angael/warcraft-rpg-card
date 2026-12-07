/**
 * Why: skills as something to read during play: name, tested characteristic, rank pips and the chance to roll
 * against. Trained skills stand out, untrained ones step back. A row opens the skill itself: its ladder of ranks
 * (what each gives and costs; pressing one buys or returns it) and how the chance adds up.
 * Use in: SkillsTile (StatsTab), BattleTab. The every-skill-at-once table is SkillsTable in a dialog.
 * Keep out: skill maths (domain/engine/skills.ts).
 */
import { SkillBonusBreakdown } from "@/components/shared/skillBreakdown";
import type { DerivedSkill } from "@/domain/engine/derive";
import {
  ADVANCED_SKILL_RANK_COSTS,
  BASIC_SKILL_RANK_COSTS,
  BATTLE_SKILL_RANK_COSTS,
} from "@/domain/engine/skills";
import { calculatePuPools } from "@/lib/puSpending";
import {
  SKILL_REFERENCES,
  type SkillCategory,
  type SkillReference,
  getMaxRankForLevel,
  getSkillBonusForRank,
  getSkillRuleTextAtRank,
  getUnlockedSkillEffects,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Pips, PlainButton, Popover, Text } from "@/ui";
import { Lock } from "lucide-react";
import { memo } from "react";
import s from "./SkillList.module.css";

const RANK_COSTS: Record<SkillCategory, readonly number[]> = {
  battle: BATTLE_SKILL_RANK_COSTS,
  basic: BASIC_SKILL_RANK_COSTS,
  advanced: ADVANCED_SKILL_RANK_COSTS,
};

const maxRankOf = (reference: SkillReference) =>
  Math.max(0, reference.bonusByRank.length - 1);

const levelRequiredFor = (category: SkillCategory, rank: number) => {
  let level = 1;
  while (level < 25 && getMaxRankForLevel(category, level) < rank) level += 1;
  return level;
};

/** 50.5 → "50" with a quiet ".5"; whole numbers carry no ".0". */
function Chance({ values }: { values: number[] }) {
  return (
    <>
      {values.map((value, index) => {
        const [whole, fraction] = value.toFixed(1).split(".");
        return (
          <span key={index} className={s.chancePart}>
            {whole}
            {fraction !== "0" ? <small>.{fraction}</small> : null}
          </span>
        );
      })}
    </>
  );
}

function SkillEditor({
  reference,
  skill,
}: {
  reference: SkillReference;
  skill: DerivedSkill;
}) {
  const derived = useDerivedCharacter();
  const character = useCharacterStore((state) => state.character);
  const setSkillRank = useCharacterStore((state) => state.setSkillRank);
  const pools = calculatePuPools(character, derived);
  const costs = RANK_COSTS[reference.category];

  return (
    <div className={s.editor}>
      <Text size="sm" color="secondary">
        {reference.description}
      </Text>

      <div className={s.ladderHead}>
        <span>Rangi</span>
        <span>
          Masz {pools.general.remaining} PU
          {reference.category === "basic"
            ? ` + ${pools.basic.remaining} podst.`
            : ""}
        </span>
      </div>
      <div className={s.ladder}>
        {Array.from({ length: maxRankOf(reference) }, (_, index) => {
          const rank = index + 1;
          const free = rank <= skill.freeRank;
          const owned = rank <= skill.baseRank;
          const locked = rank > skill.rankCap && !owned;
          const text = getSkillRuleTextAtRank(reference, rank);
          return (
            <PlainButton
              key={rank}
              className={s.rung}
              data-state={
                free ? "free" : owned ? "owned" : locked ? "locked" : "open"
              }
              disabled={free || locked}
              aria-pressed={owned}
              aria-label={`${reference.name}, ranga ${rank}`}
              // The top bought rank is a toggle: pressing it again returns it.
              onClick={() =>
                setSkillRank(
                  reference.id,
                  rank === skill.baseRank ? rank - 1 : rank,
                )
              }
            >
              <span className={s.rungRank}>
                <span>{rank}</span>
              </span>
              <span className={s.rungText}>
                <b>+{getSkillBonusForRank(reference, rank)} do szansy</b>
                {text ? <small>{text}</small> : null}
              </span>
              <span className={s.rungPrice}>
                {free ? (
                  "za darmo"
                ) : owned ? (
                  "kupiona"
                ) : locked ? (
                  <>
                    <Lock size={11} aria-hidden /> poz.{" "}
                    {levelRequiredFor(reference.category, rank)}
                  </>
                ) : (
                  `${
                    rank === skill.baseRank + 1
                      ? (skill.nextLevelCost ?? costs[index])
                      : costs[index]
                  } PU`
                )}
              </span>
            </PlainButton>
          );
        })}
      </div>

      <div className={s.sum}>
        <SkillBonusBreakdown
          title={undefined}
          skill={skill}
          rankBonus={getSkillBonusForRank(reference, skill.rank)}
          labels={derived.modifierLabels}
          chanceFrom={
            skill.chances.length === 0
              ? undefined
              : {
                  battle: reference.category === "battle",
                  stats: reference.characteristics.map((stat) => ({
                    stat,
                    value: derived.characteristics[stat].total,
                  })),
                }
          }
        />
      </div>
    </div>
  );
}

export const SkillList = memo(function SkillList({
  category,
}: {
  category: SkillCategory;
}) {
  const derived = useDerivedCharacter();

  return (
    <div className={s.list}>
      {SKILL_REFERENCES.filter((entry) => entry.category === category).map(
        (reference) => {
          const skill = derived.skills[reference.id] as DerivedSkill;
          const tested = skill.chances.length > 0;
          const value = tested ? (
            <Chance values={skill.chances} />
          ) : (
            `+${skill.bonus}`
          );
          const effects = getUnlockedSkillEffects(reference, skill.rank);
          return (
            <Popover
              key={reference.id}
              width={380}
              placement="right-start"
              title={reference.name}
              aside={<span className={s.chance}>{value}</span>}
              trigger={
                <PlainButton
                  className={s.row}
                  data-trained={skill.bonus > 0 || undefined}
                >
                  <span className={s.main}>
                    <span className={s.name}>{reference.name}</span>
                    <span className={s.meta}>
                      {tested ? (
                        <span className={s.stat}>
                          {reference.characteristics.join(" / ")}
                        </span>
                      ) : null}
                      <Pips
                        label="Ranga"
                        value={skill.rank}
                        max={maxRankOf(reference)}
                        granted={skill.freeRank}
                        cap={skill.rankCap}
                      />
                    </span>
                  </span>
                  <span className={s.chance}>{value}</span>
                  {effects.length > 0 ? (
                    <span className={s.effects}>{effects.join(" ")}</span>
                  ) : null}
                </PlainButton>
              }
            >
              <SkillEditor reference={reference} skill={skill} />
            </Popover>
          );
        },
      )}
    </div>
  );
});
