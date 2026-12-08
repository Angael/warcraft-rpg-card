/**
 * Why: players know what alchemy is, but not why the sheet counts Preparation Points spent on Herbalizm. So the
 * counter is drawn as the road it measures: the four "Zielarz" quests, each with its threshold and reward.
 * Use in: HerbalismHelperPanel. Thresholds come from the handbook's quest texts (HERBALISM_QUESTS).
 */
import { HERBALISM_QUESTS } from "@/domain/alchemy/handbookAlchemy";
import { useCharacterStore } from "@/store/characterStore";
import { Card, NumberStepper, PlainButton, Text, Tooltip } from "@/ui";
import { Check } from "lucide-react";
import s from "./HerbalismProgress.module.css";

export function HerbalismProgress() {
  const spent = useCharacterStore(
    (state) => state.character.alchemy.herbalismPrepSpentTotal,
  );
  const setSpent = useCharacterStore(
    (state) => state.setAlchemyHerbalismPrepSpentTotal,
  );

  return (
    <Card surface="inset" padding="md" className={s.card}>
      <div className={s.head}>
        <div className={s.text}>
          <Text weight="bold">Punkty Przygotowania zużyte na Herbalizm</Text>
          <Text size="sm" color="muted">
            Licz je przez całą grę: ich suma zalicza zadania Zielarza.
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
        {HERBALISM_QUESTS.map((quest, index) => {
          const from = HERBALISM_QUESTS[index - 1]?.target ?? 0;
          const part = (spent - from) / (quest.target - from);
          const reached = spent >= quest.target;
          return (
            <li key={quest.id}>
              <Tooltip
                title={quest.name}
                label={`${quest.requirementText}\n\nNagroda: ${quest.rewardText}`}
                width={320}
              >
                <PlainButton
                  className={s.step}
                  data-reached={reached || undefined}
                >
                  <span className={s.bar} aria-hidden>
                    <span
                      style={{
                        width: `${Math.min(1, Math.max(0, part)) * 100}%`,
                      }}
                    />
                  </span>
                  <span className={s.target}>
                    {quest.target}
                    {reached ? (
                      <Check size={13} aria-label="osiągnięte" />
                    ) : null}
                  </span>
                  <span className={s.name}>
                    {quest.name.replace(/^Zielarz:?\s*/, "")}
                  </span>
                </PlainButton>
              </Tooltip>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
