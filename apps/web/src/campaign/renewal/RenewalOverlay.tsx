/**
 * Why: the renewal moment over the open sheet's resources. A click-through canvas over the whole window (the
 * bars may be in the sidebar, the top bar's strip or the phone's drawer) on which renewalScene pours light into
 * every bar that shows a renewed pool, plus one polite live message for screen readers. Bars and counters take
 * part by carrying `data-renewal-pool` (and `data-renewal-tone`, `data-renewal-kind="points"` for a counter).
 * The text of the moment (the change on each bar, the reason) is in RenewalMarks, in the panels themselves.
 * Use in: the app shell, once (next to XpAward). Keep out: what changed (renewal.ts), when it shows (renewalStore).
 */
import { useCharacterStore } from "@/store/characterStore";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./RenewalMarks.module.css";
import type { Pool, Renewal } from "./renewal";
import { renewalSentence } from "./renewal";
import {
  type RenewalScene,
  type SceneTarget,
  startRenewalScene,
} from "./renewalScene";
import { useRenewal } from "./renewalStore";

const fraction = (value: number, max: number) =>
  Math.min(1, Math.max(0, value / Math.max(1, max)));

/** Every element on the page that shows a pool of this renewal. */
const targetsOf = (renewal: Renewal): SceneTarget[] =>
  [...document.querySelectorAll<HTMLElement>("[data-renewal-pool]")].flatMap(
    (element, index) => {
      const pool = element.dataset.renewalPool as Pool;
      const change = renewal.changes.find((c) => c.pool === pool);
      if (!change) return [];
      const kind = element.dataset.renewalKind === "points" ? "points" : "bar";
      const measured =
        kind === "bar"
          ? (element.querySelector<HTMLElement>(
              "[data-renewal-bar], [role=slider], [role=meter]",
            ) ?? element)
          : element;
      return [
        {
          key: `${pool}:${index}`,
          element: measured,
          kind,
          from: fraction(change.from, change.max),
          to: fraction(change.to, change.max),
          toneVar: `--tone-${element.dataset.renewalTone ?? "accent"}`,
        },
      ];
    },
  );

export function RenewalOverlay() {
  const shown = useRenewal();
  const [running, setRunning] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<{ id: number; scene: RenewalScene } | null>(null);
  const energyName = useCharacterStore(
    ({ character }) => character.resources.energyName,
  );
  const otherName = useCharacterStore(
    ({ character }) => character.resources.other.name,
  );
  const names = {
    energy: energyName.trim() || "Energia",
    other: otherName.trim() || "Zasób klasy",
  };

  useLayoutEffect(() => {
    if (!shown || !canvas.current) return;
    const targets = targetsOf(shown.renewal);
    if (scene.current?.id === shown.id) {
      scene.current.scene.aim(targets);
      return;
    }
    scene.current?.scene.stop();
    setRunning(true);
    const id = shown.id;
    scene.current = {
      id,
      scene: startRenewalScene(canvas.current, {
        targets,
        reduced: shown.still,
        onDone: () => {
          if (scene.current?.id !== id) return;
          scene.current = null;
          setRunning(false);
        },
      }),
    };
  }, [shown]);

  // A still scene has no end of its own: it goes with the renewal.
  const still = useRef(false);
  if (shown) still.current = shown.still;
  useEffect(() => {
    if (shown || !scene.current || !still.current) return;
    scene.current.scene.stop();
    scene.current = null;
    setRunning(false);
  }, [shown]);
  useEffect(() => () => scene.current?.scene.stop(), []);

  return createPortal(
    <>
      {shown || running ? (
        <canvas ref={canvas} className={s.canvas} aria-hidden />
      ) : null}
      <output className={s.srOnly} aria-live="polite">
        {shown ? renewalSentence(shown.renewal, names) : ""}
      </output>
    </>,
    document.body,
  );
}
