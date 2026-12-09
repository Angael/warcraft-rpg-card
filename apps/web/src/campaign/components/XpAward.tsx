/**
 * Why: the moment a player gets XP from the GM. It covers the whole screen: sparks gather into a ring around the
 * character's level and fill it, a level reached bursts it, and the player takes the XP with one button.
 * The XP waits in the save (`experience.sessionRawXP`) until then, so a closed tab shows it again next time.
 * `XpAwardMoment` is the screen itself (stories); `XpAward` shows it for the open character when XP waits.
 * Use in: the app shell, once (next to OwnCampaignSync). Keep out: the canvas (xpAwardScene) and XP maths (pendingXp).
 */
import { useOwnPlace } from "@/campaign/ownCampaign";
import {
  type XpGain,
  formatXp,
  pendingXpGain,
  withPendingXpTaken,
} from "@/domain/character/pendingXp";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { Button } from "@/ui";
import { Sparkles } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import s from "./XpAward.module.css";
import { type XpScene, startXpScene } from "./xpAwardScene";

const lessMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function XpAwardMoment({
  gain,
  name,
  giver,
  onAccept,
}: {
  gain: XpGain;
  /** The character's name. */
  name: string;
  /** Who gave it: the GM's name. */
  giver?: string;
  onAccept: () => void;
}) {
  const titleId = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const scene = useRef<XpScene | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [level, setLevel] = useState(gain.fromLevel);
  const [settled, setSettled] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const leveled = gain.toLevel > gain.fromLevel;

  useLayoutEffect(() => {
    // Modal in the top layer: above everything, the page behind inert.
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
    if (!canvas.current) return;
    const started = startXpScene(canvas.current, {
      gain,
      reduced: lessMotion(),
      ring: () => ring.current?.getBoundingClientRect() ?? null,
      onProgress: (shown) => {
        if (counter.current) counter.current.textContent = formatXp(shown);
      },
      onLevel: setLevel,
      onSettled: () => setSettled(true),
    });
    scene.current = started;
    return started.stop;
  }, [gain]);

  useEffect(() => {
    if (settled) button.current?.focus({ preventScroll: true });
  }, [settled]);

  // The page behind does not scroll while it is up.
  useEffect(() => {
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  const accept = () => {
    if (leaving) return;
    setLeaving(true);
    const done = () => onAccept();
    if (scene.current) scene.current.release(done);
    else done();
  };

  return (
    <dialog
      ref={dialog}
      className={s.moment}
      aria-labelledby={titleId}
      data-leaving={leaving || undefined}
      data-leveled={leveled || undefined}
      // Escape takes the XP too, once it is counted: there is nothing else to do here.
      onCancel={(event) => {
        event.preventDefault();
        if (settled) accept();
      }}
    >
      <canvas ref={canvas} className={s.canvas} aria-hidden />
      <div className={s.stage}>
        <p className={s.eyebrow}>
          {giver ? `${giver} · mistrz gry` : "Mistrz gry"}
        </p>
        <div ref={ring} className={s.ring}>
          <span className={s.levelLabel}>Poziom</span>
          <span
            key={level}
            className={s.level}
            data-up={level > gain.fromLevel || undefined}
          >
            {level}
          </span>
        </div>
        <h2 id={titleId} className={s.title}>
          {level > gain.fromLevel ? "Nowy poziom" : "Doświadczenie"}
        </h2>
        <p className={s.gain}>
          <span className={s.plus}>+</span>
          <span ref={counter} className={s.count}>
            0
          </span>
          <span className={s.unit}>PD</span>
        </p>
        <p className={s.detail}>
          {name} dostaje {formatXp(gain.raw)} PD z sesji · mnożnik{" "}
          {gain.coefficient}%
        </p>
        <div className={s.after} data-shown={settled || undefined}>
          <p className={s.next}>
            {gain.toNeeded
              ? `${formatXp(gain.toXP)} / ${gain.toNeeded} PD do poziomu ${gain.toLevel + 1}`
              : "Najwyższy poziom"}
            {leveled ? (
              <>
                <br />
                Nowe wybory czekają w zakładce Klasa.
              </>
            ) : null}
          </p>
          <Button
            ref={button}
            size="lg"
            className={s.take}
            leftSection={<Sparkles size={18} />}
            onClick={accept}
            disabled={!settled}
          >
            Przyjmij
          </Button>
        </div>
      </div>
    </dialog>
  );
}

/** Shows the moment when the open character (the player's own) has XP from the GM waiting. */
export function XpAward() {
  const character = useCharacterStore((state) => state.character);
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);
  const isOwn = useCharacterOwnerStore((state) => state.owner === null);
  const giver = useOwnPlace().summary?.gmName;
  const raw = character.experience.sessionRawXP;
  // One gain per award: the sheet changing under the moment does not restart it.
  const [shown, setShown] = useState<{ raw: number; gain: XpGain } | null>(
    null,
  );
  useEffect(() => {
    if (!isOwn) return setShown(null);
    setShown((current) => {
      if (current?.raw === raw) return current;
      const gain = pendingXpGain(useCharacterStore.getState().character);
      return gain ? { raw, gain } : null;
    });
  }, [raw, isOwn]);

  if (!shown) return null;
  return (
    <XpAwardMoment
      key={shown.raw}
      gain={shown.gain}
      name={character.name || "Twoja postać"}
      giver={giver}
      onAccept={() => {
        replaceCharacter(
          withPendingXpTaken(useCharacterStore.getState().character),
        );
        setShown(null);
      }}
    />
  );
}
