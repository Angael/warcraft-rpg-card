/**
 * Why: a quest ability ("Zadanie (!): … Nagroda (?): …") has no prose of its own, so its task and
 * reward are what tells the player what it is.
 * Use in: every sheet view of a catalog ability (AbilityCard, BookOfferCard, PathOptionCard).
 */
import type { AbilityQuestText } from "@/domain/abilities/handbookAbilities";
import { cx } from "@/ui";
import s from "./AbilityQuest.module.css";

export function AbilityQuest({
  quest,
  compact = false,
}: {
  quest: AbilityQuestText;
  compact?: boolean;
}) {
  return (
    <dl className={cx(s.quest, compact && s.compact)}>
      <div className={s.task}>
        <dt>
          <span className={s.mark} aria-hidden>
            !
          </span>
          Zadanie
        </dt>
        <dd>{quest.task}</dd>
      </div>
      <div className={s.reward}>
        <dt>
          <span className={s.mark} aria-hidden>
            ?
          </span>
          Nagroda
        </dt>
        <dd>{quest.reward}</dd>
      </div>
    </dl>
  );
}
