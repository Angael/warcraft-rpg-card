/**
 * Why: the "Użyj" button of an ability card or a basic action, with a running cooldown beside it. It is never
 * disabled: when the moment looks wrong (too little Energy, cooldown, someone else's turn, no turn time left)
 * the button is muted and its tooltip lists why, and using it anyway is one click (undo is in the toast).
 * After a use it says "Użyto" for a moment, in the same width, so nothing moves.
 * Use in: AbilityCard headers (`AbilityUse`, wired to the store) and BasicActions. `AbilityUseButton` is the
 * store-free view.
 * Keep out: paying and dispatching (./useAbilityUse.tsx), the rules (./abilityUse.ts).
 */
import { Button, Tooltip, cx } from "@/ui";
import { Check, CircleAlert, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import s from "./AbilityUseButton.module.css";
import {
  type UseCheck,
  type UseSpec,
  cooldownText,
  usedSummary,
} from "./abilityUse";
import {
  type AbilityUse as AbilityUseState,
  useAbilityUse,
} from "./useAbilityUse";

const USED_MS = 1400;

function UseHint({ check }: { check: UseCheck }) {
  const cost = usedSummary(check.payments, check.time);
  return (
    <div className={s.hint}>
      {check.reasons.length ? (
        <ul className={s.reasons}>
          {check.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      ) : null}
      <span className={s.hintCost}>
        {cost ? `Zapłacisz: ${cost}` : "Bez kosztu do odjęcia"}
      </span>
      {check.notes.map((note) => (
        <span key={note} className={s.note}>
          {note}
        </span>
      ))}
      {check.reasons.length ? (
        <span className={s.note}>
          Możesz użyć mimo to; cofniesz w powiadomieniu.
        </span>
      ) : null}
    </div>
  );
}

export function AbilityUseButton({
  name,
  check,
  cooldown,
  onUse,
  className,
}: {
  /** For the button's accessible name. */
  name: string;
  check: UseCheck;
  cooldown?: AbilityUseState["cooldown"];
  onUse: () => void;
  className?: string;
}) {
  const [used, setUsed] = useState(false);
  useEffect(() => {
    if (!used) return;
    const timer = setTimeout(() => setUsed(false), USED_MS);
    return () => clearTimeout(timer);
  }, [used]);
  const muted = check.reasons.length > 0;

  return (
    <div className={cx(s.use, className)}>
      {cooldown ? (
        <Tooltip
          label={
            cooldown.turns === null
              ? "Odnowienie do końca walki"
              : `Odnowienie: jeszcze ${cooldownText(cooldown)}`
          }
        >
          <span className={s.cooldown}>
            <RotateCcw size={13} aria-hidden />
            {cooldownText(cooldown)}
          </span>
        </Tooltip>
      ) : null}
      <Tooltip content={<UseHint check={check} />}>
        <Button
          size="sm"
          variant={used ? "light" : muted ? "default" : "light"}
          tone={used ? "success" : muted ? "neutral" : "accent"}
          className={cx(s.button, muted && !used && s.muted)}
          data-state={used ? "used" : muted ? "muted" : "ready"}
          leftSection={
            used ? (
              <Check size={15} aria-hidden />
            ) : muted ? (
              <CircleAlert size={15} aria-hidden className={s.alert} />
            ) : null
          }
          aria-label={`Użyj: ${name}${muted ? ` (${check.reasons.join(", ")})` : ""}`}
          onClick={() => {
            onUse();
            setUsed(true);
          }}
        >
          {used ? "Użyto" : "Użyj"}
        </Button>
      </Tooltip>
    </div>
  );
}

/** The button wired to the open character and its campaign fight. */
export function AbilityUse({
  spec,
  className,
}: {
  spec: UseSpec;
  className?: string;
}) {
  const { check, cooldown, use } = useAbilityUse(spec);
  return (
    <AbilityUseButton
      name={spec.name}
      check={check}
      cooldown={cooldown}
      onUse={use}
      className={className}
    />
  );
}
