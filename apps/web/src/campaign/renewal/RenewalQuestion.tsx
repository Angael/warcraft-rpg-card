/**
 * Why: a rule of the character depends on something only the player knows ("czy postać jest najedzona?"). One short
 * question over the whole screen when a fight is about to start or has started, then the answer is remembered until
 * the next day. Nothing waits for it: the table plays on, the certain part is counted, and a late "yes" pays back the
 * turns that passed. "Później" puts it away until the fight ends; it stays in the Regeneracja dialog.
 * `RenewalQuestionView` is the screen itself (stories); `RenewalQuestion` shows it for the open character.
 * Use in: the app shell, once (next to RenewalOverlay). Keep out: which rules ask (packages/campaign › renewalRules.ts).
 */
import { Button, ModalLayer } from "@/ui";
import { useEffect, useId, useState } from "react";
import s from "./RenewalQuestion.module.css";
import { RENEWAL_QUESTIONS, renewalName, renewalQuote } from "./ownRenewal";
import { questionNow, useOwnRenewal } from "./useOwnRenewal";

export function RenewalQuestionView({
  ruleId,
  failed = false,
  onAnswer,
  onLater,
}: {
  ruleId: string;
  failed?: boolean;
  onAnswer: (yes: boolean) => void;
  onLater: () => void;
}) {
  const titleId = useId();
  const texts = RENEWAL_QUESTIONS[ruleId];
  if (!texts) return null;
  return (
    <ModalLayer
      opened
      onClose={onLater}
      aria-labelledby={titleId}
      overlayClassName={s.overlay}
      className={s.box}
    >
      <div data-surface="night" className={s.stage}>
        <p className={s.source}>{renewalName(ruleId)}</p>
        <h2 id={titleId} className={s.title}>
          {texts.question}
        </h2>
        <p className={s.quote}>{renewalQuote(ruleId)}</p>
        <div className={s.answers}>
          <Button size="lg" onClick={() => onAnswer(true)}>
            {texts.yes}
          </Button>
          <Button size="lg" variant="default" onClick={() => onAnswer(false)}>
            {texts.no}
          </Button>
        </div>
        <Button variant="subtle" tone="neutral" onClick={onLater}>
          Później
        </Button>
        <p className={s.after} role={failed ? "alert" : undefined}>
          {failed
            ? "Nie udało się. Spróbuj ponownie."
            : "Zapamiętam do nowego dnia. Punkty za minione tury dolicza się po odpowiedzi."}
        </p>
      </div>
    </ModalLayer>
  );
}

export function RenewalQuestion() {
  const own = useOwnRenewal();
  const { participant, state, onSend } = own;
  const [later, setLater] = useState(false);
  const [failed, setFailed] = useState(false);
  const isOn = !!(state?.combat || state?.rolling);
  // The next fight asks again.
  useEffect(() => {
    if (!isOn) setLater(false);
  }, [isOn]);
  const rule = questionNow(own);
  if (!rule || !participant || later) return null;
  return (
    <RenewalQuestionView
      ruleId={rule.id}
      failed={failed}
      onLater={() => setLater(true)}
      onAnswer={(yes) =>
        void onSend({
          type: "answerRenewal",
          participantId: participant.id,
          ruleId: rule.id,
          yes,
        }).then((ok) => setFailed(!ok))
      }
    />
  );
}
