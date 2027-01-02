/**
 * Why: an hour written straight into the text it is shown in, in place of the browser's own time field (12-hour in some
 * languages, and its look cannot be changed). It takes the type around it; a thin frame says it can be written in.
 * - Digits are enough: "1930" becomes 19:30 and "7" becomes 07:. What is still missing shows as faint dashes.
 * - The first click or focus takes the whole hour, the next click only the hours or the minutes.
 * - Arrows up and down: an hour, or five minutes when the caret is in the minutes.
 * - The wheel over it: an hour, also without focus.
 * - Pasting understands "19.30", "930", "7:30 pm".
 * `onChange` gets minutes since midnight as soon as the hour is known; leaving the field finishes or drops the rest.
 * Use in: any hour that can be changed. Keep out: reading and shaping the text (clockText.ts).
 */
import { type InputHTMLAttributes, useRef, useState } from "react";
import s from "./ClockInput.module.css";
import { DAY_MINUTES, clockOf, maskClock, parseClock } from "./clockText";
import { useWheelStep } from "./useWheelStep";

const EMPTY = "00:00";
const MINUTE_STEP = 5;

export type ClockInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "type" | "size"
> & {
  /** Minutes since midnight. */
  value: number;
  onChange: (minute: number) => void;
  "aria-label": string;
};

export function ClockInput({
  value,
  onChange,
  className,
  ...rest
}: ClockInputProps) {
  /** What is typed while the field has focus; null shows `value`. */
  const [draft, setDraft] = useState<string | null>(null);
  const justFocused = useRef(false);
  const text = draft ?? clockOf(value);
  const isPrefix = /^\d{0,2}$|^\d{2}:/.test(text);

  const emit = (minute: number) => {
    if (minute !== value) onChange(minute);
  };
  const ref = useRef<HTMLInputElement>(null);
  useWheelStep(ref, (by) => {
    const from = parseClock(text) ?? value;
    setDraft(null);
    emit((from + by * 60 + DAY_MINUTES) % DAY_MINUTES);
  });
  /** Writes the text at once, so the caret set with it stays. */
  const write = (
    input: HTMLInputElement,
    next: string,
    from: number,
    to = from,
  ) => {
    input.value = next;
    input.setSelectionRange(from, to);
  };
  const settle = (
    input: HTMLInputElement,
    minute: number,
    part?: "minutes",
  ) => {
    setDraft(null);
    emit(minute);
    if (part) write(input, clockOf(minute), 3, 5);
    else write(input, clockOf(minute), 0, 2);
  };

  return (
    <span className={[s.clock, className].filter(Boolean).join(" ")}>
      <span className={s.ghost} aria-hidden>
        <span>{isPrefix ? text : EMPTY}</span>
        {isPrefix
          ? [...EMPTY.slice(text.length)].map((char, index) =>
              char === ":" ? (
                char
              ) : (
                // biome-ignore lint/suspicious/noArrayIndexKey: places of one short text
                <i key={index} className={s.missing}>
                  {char}
                </i>
              ),
            )
          : null}
      </span>
      <input
        {...rest}
        ref={ref}
        className={s.input}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        spellCheck={false}
        value={text}
        onPointerDown={(event) => {
          justFocused.current = document.activeElement !== event.currentTarget;
        }}
        onFocus={(event) => event.currentTarget.select()}
        onClick={({ currentTarget: input }) => {
          const { selectionStart: from, selectionEnd: to } = input;
          if (justFocused.current) input.select();
          else if (from !== null && from === to && input.value.length === 5)
            input.setSelectionRange(from < 3 ? 0 : 3, from < 3 ? 2 : 5);
          justFocused.current = false;
        }}
        onChange={({ currentTarget: input, nativeEvent }) => {
          const typed = {
            text: input.value,
            caret: input.selectionStart ?? input.value.length,
          };
          const kind = (nativeEvent as InputEvent).inputType ?? "";
          const next = maskClock(typed, kind.startsWith("delete"));
          write(input, next.text, next.caret);
          setDraft(next.text);
          const minute = parseClock(next.text);
          if (minute !== null && /^\d{2}:/.test(next.text)) emit(minute);
        }}
        onPaste={(event) => {
          const minute = parseClock(event.clipboardData.getData("text"));
          if (minute === null) return;
          event.preventDefault();
          settle(event.currentTarget, minute);
          event.currentTarget.select();
        }}
        onKeyDown={(event) => {
          const input = event.currentTarget;
          if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault();
            const up = event.key === "ArrowUp";
            const from = parseClock(text) ?? value;
            const inMinutes = (input.selectionStart ?? 0) > 2;
            const step = inMinutes ? MINUTE_STEP : 60;
            // Minutes go to the next round five.
            const moved = !inMinutes
              ? from + (up ? step : -step)
              : up
                ? (Math.floor(from / step) + 1) * step
                : (Math.ceil(from / step) - 1) * step;
            settle(
              input,
              (moved + DAY_MINUTES) % DAY_MINUTES,
              inMinutes ? "minutes" : undefined,
            );
          } else if (event.key === "Enter" && draft !== null) {
            // The first Enter ends the writing; the form is sent by the next one, with the hour already in it.
            event.preventDefault();
            settle(input, parseClock(draft) ?? value);
            input.select();
          }
        }}
        onBlur={() => {
          if (draft === null) return;
          emit(parseClock(draft) ?? value);
          setDraft(null);
        }}
      />
    </span>
  );
}
