/**
 * Why: players know what alchemy is, but not why the sheet counts Preparation Points spent on Herbalizm. So the
 * counter is drawn as the road it measures: the four "Zielarz" quests, each with its threshold, and under the road
 * the rewards already earned. The counter alone completes them (domain/quests), so there is nothing to mark.
 * Use in: HerbalismHelperPanel. Thresholds come from the handbook's quest texts (HERBALISM_QUESTS).
 */
import { HERBALISM_QUESTS } from "@/domain/alchemy/handbookAlchemy";
import type { QuestState } from "@/domain/quests/quests";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import {
  Card,
  NumberStepper,
  PlainButton,
  Text,
  Tooltip,
  UnlockBurst,
  useJustUnlocked,
} from "@/ui";
import { Check, Leaf } from "lucide-react";
import s from "./HerbalismProgress.module.css";

type Quest = (typeof HERBALISM_QUESTS)[number];

const shortName = ({ name }: Quest) => name.replace(/^Zielarz:?\s*/, "");

function Milestone({
  quest,
  from,
  spent,
  done,
}: { quest: Quest; from: number; spent: number; done: boolean }) {
  const fresh = useJustUnlocked(done);
  const part = Math.min(1, Math.max(0, (spent - from) / (quest.target - from)));
  return (
    <li>
      <Tooltip
        title={quest.name}
        label={`${quest.requirementText}\n\nNagroda: ${quest.rewardText}`}
        width={320}
      >
        <PlainButton
          className={s.step}
          data-reached={done || undefined}
          data-fresh={fresh || undefined}
        >
          <span className={s.track} aria-hidden>
            <span className={s.bar}>
              <span style={{ transform: `scaleX(${part})` }} />
            </span>
            <span className={s.seal}>
              {done ? <Check size={14} strokeWidth={3} /> : <Leaf size={12} />}
              {fresh ? <UnlockBurst /> : null}
            </span>
          </span>
          <span className={s.target}>{quest.target} PP</span>
          <span className={s.name}>
            {shortName(quest)}
            {done ? <span className={s.hidden}> (osiągnięte)</span> : null}
          </span>
        </PlainButton>
      </Tooltip>
    </li>
  );
}

/** One earned reward. It is always mounted, so it can tell the moment it is earned; until then it shows nothing. */
function Reward({ quest, done }: { quest: Quest; done: boolean }) {
  const fresh = useJustUnlocked(done);
  if (!done) return null;
  return (
    <li
      className={s.reward}
      data-fresh={fresh || undefined}
      data-testid="herbalism-reward"
    >
      <div className={s.rewardBody}>
        <Check size={15} strokeWidth={3} aria-hidden />
        <Text size="sm">
          <strong>{quest.name}</strong>
          <span className={s.dash}> – </span>
          {quest.rewardText}
        </Text>
      </div>
    </li>
  );
}

/** What stands between the player and the next reward. */
const missing = ({ steps }: QuestState): string =>
  steps
    .filter(({ value, target }) => value < target)
    .map(({ label, value, target }) =>
      label === "Poziom" ? `poziom ${target}` : `${target - value} PP`,
    )
    .join(" i ");

export function HerbalismProgress() {
  const spent = useCharacterStore(
    (state) => state.character.alchemy.herbalismPrepSpentTotal,
  );
  const setSpent = useCharacterStore(
    (state) => state.setAlchemyHerbalismPrepSpentTotal,
  );
  const { quests } = useDerivedCharacter();
  const isDone = (quest: Quest) => quests[quest.id]?.done ?? false;
  const next = HERBALISM_QUESTS.find((quest) => {
    const state = quests[quest.id];
    return state && !state.done;
  });
  const nextState = next && quests[next.id];

  return (
    <Card surface="inset" padding="md" className={s.card}>
      <div className={s.head}>
        <div className={s.text}>
          <Text weight="bold">Punkty Przygotowania zużyte na Herbalizm</Text>
          <Text size="sm" color="muted">
            Licz je przez całą grę: ich suma sama zalicza zadania Zielarza.
          </Text>
        </div>
        <NumberStepper
          label="Punkty Przygotowania zużyte na Herbalizm"
          min={0}
          value={spent}
          onChange={setSpent}
        />
      </div>

      <ol className={s.road}>
        {HERBALISM_QUESTS.map((quest, index) => (
          <Milestone
            key={quest.id}
            quest={quest}
            from={HERBALISM_QUESTS[index - 1]?.target ?? 0}
            spent={spent}
            done={isDone(quest)}
          />
        ))}
      </ol>

      <div>
        <ul className={s.rewards} aria-label="Osiągnięte nagrody Zielarza">
          {HERBALISM_QUESTS.map((quest) => (
            <Reward key={quest.id} quest={quest} done={isDone(quest)} />
          ))}
        </ul>
        {next && nextState ? (
          <Text size="sm" color="muted" className={s.next}>
            Do nagrody „{next.name}” brakuje: {missing(nextState)}.
          </Text>
        ) : null}
        {HERBALISM_QUESTS.some(({ id }) => quests[id]) ? null : (
          <Text size="sm" color="muted" className={s.next}>
            Zadania i ich nagrody daje zdolność „Doświadczenie Polowe” z Księgi
            Tajemnic Alchemicznych (0 PU).
          </Text>
        )}
      </div>
    </Card>
  );
}
