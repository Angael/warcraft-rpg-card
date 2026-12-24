/**
 * Why: how far the player is with an owned quest ability, right under its task: a counter for what only the player
 * can count, the sheet's own number for the rest, and the mark that turns the reward on. One who only looks at the
 * sheet (another player's) gets the same numbers without controls.
 * Use in: AbilityQuest. `SheetQuestTracker` is the one wired to the open character.
 * Keep out: which quests count what and when they are done (domain/quests).
 */
import type { QuestState } from "@/domain/quests/quests";
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  NumberStepper,
  Text,
  UnlockBurst,
  useJustUnlocked,
} from "@/ui";
import { Check, StickyNote } from "lucide-react";
import s from "./QuestTracker.module.css";

export interface QuestTrackerProps {
  state: QuestState;
  /** `index` among the counters of the player's own. */
  onCount?: (index: number, value: number) => void;
  onDone?: (done: boolean) => void;
  /** Opens the ability's note: offered where nothing can be counted. */
  onNote?: () => void;
}

export function QuestTracker({
  state: { steps, done, completesItself, countOnly, rewardWaits },
  onCount,
  onDone,
  onNote,
}: QuestTrackerProps) {
  const fresh = useJustUnlocked(done);
  let ownIndex = 0;
  return (
    <div className={s.tracker} data-done={done || undefined}>
      {steps.map(({ label, value, target, max, byHand }) => {
        const index = byHand ? ownIndex++ : -1;
        return (
          <div key={label} className={s.step}>
            <span>{label}</span>
            <span className={s.count}>
              {byHand && onCount ? (
                <NumberStepper
                  label={label}
                  min={0}
                  max={max}
                  value={value}
                  onChange={(next) => onCount(index, next)}
                />
              ) : (
                <strong>{value}</strong>
              )}
              <span className={s.target}>z {target}</span>
            </span>
          </div>
        );
      })}
      <div className={s.actions}>
        {onDone && !countOnly ? (
          <Button
            size="xs"
            variant={done ? "light" : "default"}
            tone={done ? "success" : "neutral"}
            aria-pressed={done}
            leftSection={done ? <Check size={13} /> : undefined}
            onClick={() => onDone(!done)}
          >
            {done ? "Ukończone" : "Oznacz jako ukończone"}
          </Button>
        ) : done ? (
          <Text as="span" size="xs" weight="semibold" color="success">
            Ukończone
          </Text>
        ) : null}
        {fresh ? <UnlockBurst /> : null}
        {onNote && steps.length === 0 && !done ? (
          <Button
            size="xs"
            variant="subtle"
            tone="neutral"
            leftSection={<StickyNote size={13} />}
            onClick={onNote}
          >
            Zapisz postęp
          </Button>
        ) : null}
        {done && rewardWaits ? (
          <Text as="span" size="xs" weight="semibold" color="warning">
            Nagroda czeka na wybór w zakładce Klasa
          </Text>
        ) : completesItself && !done && onDone ? (
          <Text as="span" size="xs" color="muted">
            zaliczy się samo
          </Text>
        ) : null}
      </div>
    </div>
  );
}

export function SheetQuestTracker({
  questId,
  ...props
}: Pick<QuestTrackerProps, "state" | "onNote"> & { questId: string }) {
  const setQuestCount = useCharacterStore((store) => store.setQuestCount);
  const setQuestDone = useCharacterStore((store) => store.setQuestDone);
  return (
    <QuestTracker
      {...props}
      onCount={(index, value) => setQuestCount(questId, index, value)}
      onDone={(done) => setQuestDone(questId, done)}
    />
  );
}
