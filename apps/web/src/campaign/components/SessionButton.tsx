/**
 * Why: the first button of an evening: a new session gives Przeznaczenie back and what works once a session. It stands on the
 * fight bar only when the last session began long ago (`SESSION_MS`) and until it is pressed; a fight hides it for its time.
 * Pressed, it says so in its own place and goes. Nothing starts a session by itself: the GM also looks in between evenings.
 * Use in: CampaignPage (the GM's tools of FightBar). Another session on the same day starts in CampaignSettingsPage.
 * Keep out: what a session renews (packages/campaign › timeRenewal, charges).
 */
import { Button, Tooltip } from "@/ui";
import { type CampaignState, SESSION_MS, sessionStart } from "@wrpg/campaign";
import { Check, DoorOpen } from "lucide-react";
import { useEffect, useState } from "react";
import s from "./SessionButton.module.css";

export const SESSION_GIVES =
  "Odnawia Punkty Przeznaczenia i to, co działa raz na sesję.";
const DONE_MS = 2500;

/** Whether it is time for a new session; the page may be open when that time comes. */
function useSessionDue(state: CampaignState) {
  const began = sessionStart(state);
  const [now, setNow] = useState(Date.now);
  const left = began === undefined ? 0 : began + SESSION_MS - now;
  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setNow(Date.now()), left);
    return () => clearTimeout(timer);
  }, [left]);
  return left <= 0;
}

export function SessionButton({
  state,
  onStart,
}: {
  state: CampaignState;
  /** False when it did not go through. */
  onStart: () => Promise<boolean>;
}) {
  const isDue = useSessionDue(state);
  const [step, setStep] = useState<"idle" | "sending" | "done">("idle");
  useEffect(() => {
    if (step !== "done") return;
    const timer = setTimeout(() => setStep("idle"), DONE_MS);
    return () => clearTimeout(timer);
  }, [step]);

  if (state.combat || state.rolling) return null;
  if (step === "done")
    return (
      <output className={s.done}>
        <Check size={18} aria-hidden />
        <span className={s.words}>Przeznaczenie odnowione</span>
      </output>
    );
  if (!isDue) return null;
  return (
    <Tooltip label={SESSION_GIVES} placement="bottom">
      <Button
        aria-label="Zacznij sesję"
        loading={step === "sending"}
        onClick={async () => {
          setStep("sending");
          setStep((await onStart()) ? "done" : "idle");
        }}
      >
        <span className={s.label}>
          <DoorOpen size={18} aria-hidden />
          <span className={s.words}>Zacznij sesję</span>
        </span>
      </Button>
    </Tooltip>
  );
}
