/**
 * Why: what a GM counts and jots down in play, always in sight on the right leaf of their screen: the degrees of a test on
 * a ruler of a hundred, a quick sum, and a sheet for short notes that fills the rest of the leaf.
 * The notes stay in this browser, for each campaign apart: nobody else gets them.
 * Use in: GmScreen (`side`). Keep out: the players' tools (components/helpers) and the counting (helperMath).
 */
import {
  BAD_LUCK_FROM,
  sumOf,
  testOutcome,
} from "@/components/helpers/helperMath";
import { plural } from "@/lib/plural";
import { NumberInput, TextInput, Textarea } from "@/ui";
import { type CSSProperties, useState } from "react";
import s from "./GmHelpers.module.css";

function SuccessDegrees() {
  const [roll, setRoll] = useState(40);
  const [target, setTarget] = useState(55);
  const { isSuccess, isBadLuck, degrees } = testOutcome(roll, target);
  return (
    <section
      className={s.test}
      aria-label="Stopnie sukcesu"
      data-success={isSuccess || undefined}
    >
      <NumberInput
        className={s.number}
        label="Rzut"
        min={1}
        max={100}
        wheel
        value={roll}
        onChange={setRoll}
      />
      <NumberInput
        className={s.number}
        label="Szansa"
        min={0}
        max={200}
        wheel
        value={target}
        onChange={setTarget}
      />
      <output className={s.outcome}>
        <span className={s.degrees}>{degrees}</span>{" "}
        <span className={s.words}>
          {plural(degrees, "stopień", "stopnie", "stopni")}{" "}
          <b>{isSuccess ? "sukcesu" : "porażki"}</b>
          {isBadLuck ? ", Pech" : null}
        </span>
      </output>
      {/* Every mark is one more degree, counted from the chance. */}
      <div
        className={s.ruler}
        style={
          {
            "--roll": roll,
            "--chance": Math.min(target, BAD_LUCK_FROM - 1),
            "--first": target % 10,
            "--luck": BAD_LUCK_FROM - 1,
          } as CSSProperties
        }
        aria-hidden
      >
        <span className={s.chance} />
        <span className={s.luck} />
        <span className={s.marks} />
        <span className={s.needle} />
      </div>
    </section>
  );
}

function QuickSum() {
  const [text, setText] = useState("");
  const sum = sumOf(text);
  const isWrong = sum === null && /\d/.test(text);
  return (
    <section className={s.sum} aria-label="Sumowanie">
      <TextInput
        className={s.terms}
        aria-label="Liczby do zsumowania"
        aria-invalid={isWrong || undefined}
        autoComplete="off"
        inputMode="tel"
        placeholder="70 + 5 - 10"
        value={text}
        onChange={(event) => setText(event.currentTarget.value)}
      />
      <output className={s.total} data-wrong={isWrong || undefined}>
        {isWrong ? "Tylko liczby, + i −" : `= ${sum ?? "–"}`}
      </output>
    </section>
  );
}

const keyOf = (campaignId: string) => `wrpg:gm-scratch:${campaignId}`;
const readNotes = (campaignId: string) => {
  try {
    return localStorage.getItem(keyOf(campaignId)) ?? "";
  } catch {
    return "";
  }
};

function Scratch({ campaignId }: { campaignId: string }) {
  const [text, setText] = useState(() => readNotes(campaignId));
  const write = (next: string) => {
    setText(next);
    try {
      localStorage.setItem(keyOf(campaignId), next);
    } catch {
      // Not remembered: it still works until the page is closed.
    }
  };
  return (
    <div className={s.paper} data-surface="day">
      <Textarea
        variant="plain"
        aria-label="Szybkie notatki"
        placeholder="Szybkie notatki, widzisz je tylko Ty"
        value={text}
        onChange={(event) => write(event.currentTarget.value)}
      />
    </div>
  );
}

export function GmHelpers({ campaignId }: { campaignId: string }) {
  return (
    <div className={s.helpers}>
      <SuccessDegrees />
      <QuickSum />
      <Scratch key={campaignId} campaignId={campaignId} />
    </div>
  );
}
