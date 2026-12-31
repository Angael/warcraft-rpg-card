/**
 * Why: skills as something to read during play: name, tested characteristic, rank pips and the chance to roll
 * against. Every row looks the same; only the pips tell how far a skill is trained. A row opens the skill itself: its ladder of ranks
 * (what each gives and costs; pressing one buys or returns it) and how the chance adds up.
 * Use in: StatsTab, BattleTab (`showEffects`: rank effects under the name, as reminders in a fight).
 * `SkillRows` is the same list to read only, for any character (PartySheetDialog).
 * Keep out: skill maths (domain/engine/skills.ts).
 */
import { AbilityProse } from "@/components/abilities/AbilityProse";
import { OtherwiseLines, OtherwiseMark } from "@/components/shared/Otherwise";
import { SkillBonusBreakdown } from "@/components/shared/skillBreakdown";
import {
  type CharacterDerived,
  deriveCharacter,
} from "@/domain/engine/characterDerived";
import type { DerivedSkill } from "@/domain/engine/derive";
import { type Otherwise, otherwise } from "@/domain/engine/situational";
import {
  ADVANCED_SKILL_RANK_COSTS,
  BASIC_SKILL_RANK_COSTS,
  BATTLE_SKILL_RANK_COSTS,
} from "@/domain/engine/skills";
import { calculatePuPools } from "@/lib/puSpending";
import { signed } from "@/lib/signed";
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
import type { Character } from "@/types/character";
import { Pips, PlainButton, Popover, Text, Tooltip } from "@/ui";
import { Info, Lock } from "lucide-react";
import { memo } from "react";
import s from "./SkillList.module.css";
import ed from "./statEditor.module.css";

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

const REFUND_REASON: Record<DerivedSkill["refunds"][number]["reason"], string> =
  {
    covered: "ranga już darmowa",
    stranded: "luka poniżej",
  };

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

      {skill.refunds.map((refund) => (
        <Text key={refund.level} size="xs" color="muted">
          Zwrot {refund.pu} PU za rangę {refund.level} (
          {REFUND_REASON[refund.reason]}).
        </Text>
      ))}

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

const skillValue = (skill: DerivedSkill) =>
  skill.chances.length > 0 ? skill.chances.join(" / ") : signed(skill.bonus);

/** The skill's number in the situations that change it. */
const situationsOf = (
  derived: CharacterDerived,
  id: SkillReference["id"],
): Otherwise[] => {
  const skill = derived.skills[id];
  return skill
    ? otherwise(
        derived,
        (sheet) => sheet.skills[id]?.chanceBonus,
        skill.chances[0] ?? skill.bonus,
        skill.chances.length ? "%" : "",
      )
    : [];
};

function SkillRowBody({
  reference,
  skill,
  lines,
  showEffects = false,
}: {
  lines: readonly Otherwise[];
  reference: SkillReference;
  skill: DerivedSkill;
  showEffects?: boolean;
}) {
  const effects = showEffects
    ? getUnlockedSkillEffects(reference, skill.rank)
    : [];
  return (
    <>
      <span className={s.main}>
        <span className={s.name}>{reference.name}</span>
        <span className={s.meta}>
          {skill.chances.length > 0 ? (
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
      <span className={s.chance}>
        {skillValue(skill)}
        <OtherwiseMark lines={lines} />
      </span>
      {effects.length > 0 ? (
        <span className={s.effects}>{effects.join(" ")}</span>
      ) : null}
    </>
  );
}

export function SkillRows({
  category,
  character,
}: {
  category: SkillCategory;
  character: Character;
}) {
  const derived = deriveCharacter(character);
  return (
    <div className={s.list}>
      {SKILL_REFERENCES.filter((entry) => entry.category === category).map(
        (reference) => (
          <div key={reference.id} className={s.row}>
            <SkillRowBody
              reference={reference}
              skill={derived.skills[reference.id] as DerivedSkill}
              lines={situationsOf(derived, reference.id)}
            />
          </div>
        ),
      )}
    </div>
  );
}

export const SkillList = memo(function SkillList({
  category,
  showEffects = false,
}: {
  category: SkillCategory;
  showEffects?: boolean;
}) {
  const derived = useDerivedCharacter();

  return (
    <div className={s.list}>
      {SKILL_REFERENCES.filter((entry) => entry.category === category).map(
        (reference) => {
          const skill = derived.skills[reference.id] as DerivedSkill;
          const lines = situationsOf(derived, reference.id);
          return (
            <Popover
              key={reference.id}
              width={380}
              placement="right-start"
              title={
                <>
                  {reference.name}
                  <Tooltip
                    content={<AbilityProse text={reference.description} />}
                  >
                    <PlainButton
                      className={ed.info}
                      aria-label={`Opis: ${reference.name}`}
                    >
                      <Info size={15} />
                    </PlainButton>
                  </Tooltip>
                </>
              }
              aside={<span className={s.chance}>{skillValue(skill)}</span>}
              trigger={
                <PlainButton className={s.row}>
                  <SkillRowBody
                    reference={reference}
                    skill={skill}
                    lines={lines}
                    showEffects={showEffects}
                  />
                </PlainButton>
              }
            >
              <SkillEditor reference={reference} skill={skill} />
              <OtherwiseLines lines={lines} />
            </Popover>
          );
        },
      )}
    </div>
  );
});
