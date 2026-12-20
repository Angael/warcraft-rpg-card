/**
 * Why: the use button of an ability card or a basic action, with a running cooldown beside it, drawn with the one
 * `UseButton` look. It is never disabled: when the moment looks wrong (too little Energy, too few charges, cooldown,
 * someone else's turn, no turn time left) it is muted and its tooltip lists why; using it anyway is one click
 * (undo is in the toast). After a plain use it says "Użyto" for a moment. An entry with several ways of use gets a
 * chevron with one item per way (its cost and cast time). An entry limited per day / fight shows "Użyj · 1/3 dziś"
 * (past the limit it is muted, never blocked). An entry that switches a state on is a toggle: "Wejdź" /
 * "Użyj", then pressed "Aktywny · 2 tury"; pressing it again leaves the state (unless it cannot be left by hand).
 * Use in: AbilityCard headers and BasicActions (`AbilityUse`, wired to the store). `AbilityUseButton` is the
 * store-free view.
 * Keep out: paying and dispatching (./useAbilityUse.tsx), the rules (./abilityUse.ts).
 */
import { handbookNameOf } from "@/domain/engine/handbookUnlocks";
import { MenuItem, Tooltip, UseButton, UseWayLabel, cx } from "@/ui";
import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import s from "./AbilityUseButton.module.css";
import {
  type EffectState,
  type UseCheck,
  type UseSpec,
  cooldownText,
  effectLeftText,
  turnsText,
  usedSummary,
  usesText,
} from "./abilityUse";
import {
  type AbilityUse as AbilityUseState,
  type WayUse,
  useAbilityUse,
} from "./useAbilityUse";

const USED_MS = 1400;

const nameOf = (id: string) => handbookNameOf(id) ?? id;

function UseHint({
  check,
  ends = [],
}: { check: UseCheck; ends?: readonly string[] }) {
  const cost = usedSummary(check.payments, check.time, check.counterPayments);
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
      {ends.length ? (
        <span className={s.hintCost}>
          Zakończy: {ends.map((id) => `„${nameOf(id)}”`).join(", ")}
        </span>
      ) : null}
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

/** "2 Energii · 0,5 tury" for a way in the menu. */
const wayDetail = (way: WayUse, main: WayUse | undefined) => {
  const cost = usedSummary(
    way.check.payments,
    0,
    way.check.counterPayments,
  ).replaceAll("−", "");
  const parts = [cost || "bez kosztu"];
  const turns = (w: WayUse | undefined) =>
    w?.spec.castTime && "turns" in w.spec.castTime ? w.spec.castTime.turns : 0;
  if (main && turns(way) !== turns(main) && turns(way) > 0)
    parts.push(turnsText(turns(way)));
  return parts.join(" · ");
};

export function AbilityUseButton({
  name,
  check,
  cooldown,
  onUse,
  ways = [],
  effect = null,
  onLeave,
  className,
}: {
  /** For the button's accessible name. */
  name: string;
  check: UseCheck;
  cooldown?: AbilityUseState["cooldown"];
  onUse: () => void;
  /** Two or more ways of use: a chevron menu, the main part uses the first. */
  ways?: readonly WayUse[];
  /** The state using it switches on: the button becomes a toggle. */
  effect?: EffectState | null;
  onLeave?: () => void;
  className?: string;
}) {
  const [used, setUsed] = useState(false);
  useEffect(() => {
    if (!used) return;
    const timer = setTimeout(() => setUsed(false), USED_MS);
    return () => clearTimeout(timer);
  }, [used]);
  const muted = check.reasons.length > 0;
  const active = effect?.active;
  const ends = effect && !active ? effect.ends : [];

  const left = active ? effectLeftText(active) : undefined;
  const label = active
    ? left && active.turnsLeft !== undefined
      ? `Aktywny · ${left}`
      : "Aktywny"
    : used && !effect
      ? "Użyto"
      : ends.length
        ? "Zmień stan"
        : effect?.kind === "stance"
          ? "Wejdź"
          : check.uses
            ? `Użyj · ${usesText(check.uses)}`
            : "Użyj";
  const state = active
    ? "active"
    : used && !effect
      ? "used"
      : muted
        ? "muted"
        : "ready";
  const hint = active ? (
    <div className={s.hint}>
      <span className={s.hintCost}>
        {effect?.noManualExit
          ? "Tego stanu nie kończysz sam: mija z czasem lub po zdarzeniu."
          : "Kliknij, aby zakończyć."}
      </span>
      {left ? <span className={s.note}>Zostało: {left}</span> : null}
    </div>
  ) : (
    <UseHint check={check} ends={ends} />
  );
  const verb = effect?.kind === "stance" && !active ? "Wejdź" : "Użyj";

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
      <UseButton
        state={state}
        label={label}
        hint={hint}
        toggle={Boolean(effect)}
        aria-label={
          active
            ? `${name}: aktywny${effect?.noManualExit ? "" : ", zakończ"}`
            : `${verb}: ${name}${muted ? ` (${check.reasons.join(", ")})` : ""}`
        }
        onClick={() => {
          if (active) {
            if (!effect?.noManualExit) onLeave?.();
            return;
          }
          onUse();
          setUsed(true);
        }}
        menu={
          ways.length > 1 && !active
            ? ways.map((way) => (
                <MenuItem
                  key={way.id}
                  onSelect={() => {
                    way.use();
                    setUsed(true);
                  }}
                >
                  <UseWayLabel
                    label={way.label}
                    detail={wayDetail(way, ways[0])}
                    muted={way.check.reasons.join(" · ") || undefined}
                  />
                </MenuItem>
              ))
            : undefined
        }
      />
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
  const { check, cooldown, use, ways, effect, leave } = useAbilityUse(spec);
  return (
    <AbilityUseButton
      name={spec.name}
      check={check}
      cooldown={cooldown}
      onUse={use}
      ways={ways}
      effect={effect}
      onLeave={leave}
      className={className}
    />
  );
}
