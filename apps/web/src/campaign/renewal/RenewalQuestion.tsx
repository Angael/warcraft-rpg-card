/**
 * Why: a rule of the character depends on something only the player knows ("czy postać jest najedzona?"). One short
 * question over the whole screen, two answers, each with what it gives. A question of the day comes when a fight is
 * about to start; a question of the turn comes with its start or end. The table never waits for it: the certain part is
 * counted, and the answer adds the rest. Escape puts it away until the next turn that owes something.
 * `RenewalQuestionView` is the screen itself (stories); `RenewalQuestion` shows it for the open character.
 * Use in: the app shell, once (next to RenewalOverlay). Keep out: which rules ask (packages/campaign › renewalRules.ts)
 * and the words (ownRenewal.ts).
 */
import { ModalLayer, PlainButton } from "@/ui";
import { useId, useRef, useState } from "react";
import s from "./RenewalQuestion.module.css";
import { type RenewalQuestionText, questionText } from "./ownRenewal";
import { questionNow, useOwnRenewal } from "./useOwnRenewal";

export function RenewalQuestionView({
  text,
  failed = false,
  onAnswer,
  onLater,
}: {
  text: RenewalQuestionText;
  failed?: boolean;
  onAnswer: (yes: boolean) => void;
  onLater: () => void;
}) {
  const titleId = useId();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const answer = (yes: boolean) => (
    <PlainButton className={s.answer} onClick={() => onAnswer(yes)}>
      <span className={s.word}>{yes ? "Tak" : "Nie"}</span>{" "}
      <span className={s.result}>
        {/* "Energia +1" never breaks between the two. */}
        {(yes ? text.yes : text.no).replaceAll(" +", "\u00a0+")}
      </span>
    </PlainButton>
  );
  return (
    <ModalLayer
      opened
      onClose={onLater}
      aria-labelledby={titleId}
      overlayClassName={s.overlay}
      className={s.box}
      initialFocus={titleRef}
    >
      <div data-surface="night" data-hides-renewal className={s.stage}>
        <p className={s.source}>{text.source}</p>
        <h2 ref={titleRef} id={titleId} tabIndex={-1} className={s.title}>
          {text.question}
        </h2>
        <div className={s.answers}>
          {answer(true)}
          {answer(false)}
        </div>
        {failed ? (
          <p className={s.failed} role="alert">
            Nie udało się. Spróbuj ponownie.
          </p>
        ) : null}
      </div>
    </ModalLayer>
  );
}

export function RenewalQuestion() {
  const own = useOwnRenewal();
  const { participant, sheet, onSend } = own;
  const [laterKey, setLaterKey] = useState("");
  const [failedKey, setFailedKey] = useState("");
  const rule = questionNow(own);
  if (!rule || !participant) return null;
  // The same rule asks anew once it owes another turn.
  const key = `${rule.id}:${participant.renewal?.owed?.[rule.id] ?? 0}`;
  if (key === laterKey) return null;
  return (
    <RenewalQuestionView
      key={key}
      text={questionText(rule, sheet, participant)}
      failed={failedKey === key}
      onLater={() => setLaterKey(key)}
      onAnswer={(yes) =>
        void onSend({
          type: "answerRenewal",
          participantId: participant.id,
          ruleId: rule.id,
          yes,
        }).then((ok) => setFailedKey(ok ? "" : key))
      }
    />
  );
}
