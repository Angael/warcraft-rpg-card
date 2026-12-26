/**
 * Why: a quest ability ("Zadanie (!): … Nagroda (?): …") has no prose of its own, so its task and
 * reward are what tells the player what it is. An owned one also shows how far it is (QuestTracker as `children`).
 * Use in: every sheet view of a catalog ability (AbilityCard, AbilityDetail, PathOptionCard).
 */
import { withSummons } from "@/components/companions/summoning/SummonPhrase";
import { FormulaText } from "@/components/shared/FormulaText";
import type { AbilityQuestText } from "@/domain/abilities/handbookAbilities";
import { cx } from "@/ui";
import type { AbilitySummon } from "@wrpg/handbook";
import type { ReactNode } from "react";
import s from "./AbilityQuest.module.css";
import { renderRuleText } from "./KeywordText";

export function AbilityQuest({
  quest,
  compact = false,
  summons,
  canSummon,
  children,
}: {
  quest: AbilityQuestText;
  compact?: boolean;
  /** Phrases of the reward that call creatures (see AbilityProse). */
  summons?: readonly AbilitySummon[];
  canSummon?: boolean;
  children?: ReactNode;
}) {
  const reward = withSummons(summons, canSummon, (text) => (
    <FormulaText text={text} renderText={renderRuleText} />
  ));
  return (
    <dl className={cx(s.quest, compact && s.compact)}>
      <div className={s.task}>
        <dt>
          <span className={s.mark} aria-hidden>
            !
          </span>
          Zadanie
        </dt>
        <dd>
          <FormulaText text={quest.task} renderText={renderRuleText} />
          {children ? <div className={s.progress}>{children}</div> : null}
        </dd>
      </div>
      <div className={s.reward}>
        <dt>
          <span className={s.mark} aria-hidden>
            ?
          </span>
          Nagroda
        </dt>
        <dd>{reward(quest.reward)}</dd>
      </div>
    </dl>
  );
}
