/**
 * Prototype for #164, stories only: the one button by which any ability is used. It has one place (the end of the
 * name's row) and one size in every view and state: ready, on, resting, to be kept up. A click either does the thing
 * or asks one question; the two designs differ only in where the question shows: the button parts in place, or a
 * bubble grows out of it. One button is one action: an ability with several has a button at the words about each.
 * It never rolls for the player and never tells them to roll.
 */
import {
  RESOURCE_VISUALS,
  type ResourceKey,
} from "@/components/shared/resourceVisuals";
import { lessMotion } from "@/lib/lessMotion";
import { plural } from "@/lib/plural";
import { PlainButton, Tooltip, toneVar } from "@/ui";
import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  useFloating,
} from "@floating-ui/react";
import { Check, Hourglass, Minus, Plus, Undo2, X } from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import s from "./Use.module.css";
import {
  type Act,
  type DemoTable,
  type Result,
  type Status,
  priceOf,
} from "./demoTable";
import { flyBack, flyPrice } from "./flights";

export type Place = "split" | "bubble";

const CLOSING = 170;
const TOLD_FOR = 900;

interface Choice {
  key: string;
  label: string;
  tone: "success" | "danger" | "accent" | "info" | "neutral";
  price?: { resource: ResourceKey; amount: number };
  isMissing?: boolean;
  /** Pale until the number is given. */
  isWaiting?: boolean;
  onPick: (from: Element) => void;
}

interface Stepper {
  label: string;
  /** null: not said yet, and nothing succeeds without it. */
  value: number | null;
  min: number;
  max: number;
  onChange: (value: number | null) => void;
}

interface Question {
  key: string;
  title: string;
  stepper?: Stepper;
  choices: Choice[];
}

export interface UseButtonProps {
  name: string;
  act: Act;
  table: DemoTable;
  place: Place;
}

function Price({
  resource,
  amount,
}: { resource: ResourceKey; amount: number }) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[resource];
  if (!amount) return null;
  return (
    <span
      className={s.price}
      style={{ "--tone": toneVar(tone) } as CSSProperties}
    >
      <Swap id={String(amount)}>−{amount}</Swap>
      <Icon size={13} aria-hidden />
    </span>
  );
}

/** Its content rolls over when `id` changes; the box keeps its place. */
export function Swap({ id, children }: { id: string; children: ReactNode }) {
  const [shown, setShown] = useState<{ id: string; children: ReactNode }>({
    id,
    children,
  });
  const [gone, setGone] = useState<typeof shown>();
  if (shown.id !== id) {
    setGone(shown);
    setShown({ id, children });
  }
  return (
    <span className={s.swap}>
      {gone ? (
        <span
          key={`gone-${gone.id}`}
          className={s.swapOut}
          aria-hidden
          onAnimationEnd={() => setGone(undefined)}
        >
          {gone.children}
        </span>
      ) : null}
      <span key={shown.id} className={gone ? s.swapIn : undefined}>
        {children}
      </span>
    </span>
  );
}

/** Keeps the last value for the time of its way out. */
function useLeaving<T>(value: T | undefined): [T | undefined, boolean] {
  const [kept, setKept] = useState(value);
  if (value !== undefined && value !== kept) setKept(value);
  const isLeaving = value === undefined && kept !== undefined;
  useEffect(() => {
    if (!isLeaving) return;
    const timer = setTimeout(() => setKept(undefined), CLOSING);
    return () => clearTimeout(timer);
  }, [isLeaving]);
  return [value ?? kept, isLeaving];
}

/** How many. It may start empty: then the first "+" or a typed number says it. */
function Count({ label, value, min, max, onChange }: Stepper) {
  const nudge = (by: number) =>
    onChange(value === null ? min : Math.min(max, Math.max(min, value + by)));
  return (
    <span className={s.count} data-empty={value === null || undefined}>
      <PlainButton
        aria-label={`${label}: mniej`}
        disabled={value === null || value <= min}
        onClick={() => nudge(-1)}
      >
        <Minus size={15} />
      </PlainButton>
      <input
        aria-label={label}
        inputMode="numeric"
        placeholder="ile?"
        value={value ?? ""}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => {
          const digits = event.currentTarget.value.replace(/\D/g, "");
          onChange(
            digits ? Math.min(max, Math.max(min, Number(digits))) : null,
          );
        }}
      />
      <PlainButton
        aria-label={`${label}: więcej`}
        disabled={value !== null && value >= max}
        onClick={() => nudge(1)}
      >
        <Plus size={15} />
      </PlainButton>
    </span>
  );
}

/** The missing number asks for attention instead of the use. */
const askForCount = (from: Element) => {
  const field = from
    .closest("[data-ask]")
    ?.querySelector<HTMLElement>("[data-empty]");
  field?.querySelector("input")?.focus();
  if (!lessMotion())
    field?.animate(
      [0, -6, 5, -3, 2, 0].map((x) => ({ translate: `${x}px 0` })),
      { duration: 340, easing: "ease-out" },
    );
};

function Choices({
  question,
  isWide,
}: { question: Question; isWide?: boolean }) {
  const { stepper, choices } = question;
  return (
    <>
      {stepper ? (
        <span className={s.stepper}>
          {isWide ? stepper.label : null}
          <Count {...stepper} />
        </span>
      ) : null}
      <span className={s.choices} data-wide={isWide || undefined}>
        {choices.map((choice, i) => (
          <PlainButton
            key={choice.key}
            className={s.choice}
            data-tone={choice.tone}
            disabled={choice.isMissing}
            data-waiting={choice.isWaiting || undefined}
            style={{ "--i": i } as CSSProperties}
            onClick={(event) => choice.onPick(event.currentTarget)}
          >
            <span className={s.choiceText}>{choice.label}</span>
            {choice.price ? <Price {...choice.price} /> : null}
          </PlainButton>
        ))}
      </span>
    </>
  );
}

interface AskProps {
  question: Question;
  isLeaving: boolean;
  slot: RefObject<HTMLElement | null>;
  panel: RefObject<HTMLDivElement | null>;
}

/** B: a bubble over the card. */
function Bubble({ question, isLeaving, slot, panel }: AskProps) {
  const { refs, floatingStyles, placement } = useFloating({
    placement: "bottom-end",
    whileElementsMounted: autoUpdate,
    elements: { reference: slot.current },
    middleware: [offset(8), flip({ padding: 8 }), shift({ padding: 8 })],
  });
  return (
    <FloatingPortal>
      <div
        ref={(el) => {
          refs.setFloating(el);
          panel.current = el;
        }}
        className={s.bubblePlace}
        style={floatingStyles}
      >
        <section
          className={s.bubble}
          data-leaving={isLeaving || undefined}
          data-side={placement.startsWith("top") ? "top" : "bottom"}
          data-ask
          aria-label={question.title}
        >
          <Choices question={question} isWide />
        </section>
      </div>
    </FloatingPortal>
  );
}

/** What the button says and how it looks when nothing is asked. */
const faceOf = (act: Act, status: Status, verb: string) => {
  if (status.kind === "rest")
    return {
      kind: "rest",
      label:
        status.until ??
        (status.left === 1
          ? "Za turę"
          : `Za ${status.left} ${plural(status.left ?? 0, "turę", "tury", "tur")}`),
    };
  if (status.kind === "on")
    return status.isDue
      ? { kind: "due", label: "Podtrzymaj" }
      : {
          kind: "on",
          label: status.left
            ? `Trwa ${status.left}`
            : act.stays?.isStance
              ? "Aktywny"
              : "Działa",
        };
  return { kind: "ready", label: verb };
};

export function UseButton({ name, act, table, place }: UseButtonProps) {
  const slot = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [asked, ask] = useState(false);
  const usual = act.calls ? act.calls.usual : 1;
  const [count, setCount] = useState<number | null>(usual);
  const [told, tell] = useState<{ label: string; isFailed: boolean }>();
  const close = () => ask(false);

  useEffect(() => {
    if (!told) return;
    const timer = setTimeout(() => tell(undefined), TOLD_FOR);
    return () => clearTimeout(timer);
  }, [told]);

  useEffect(() => {
    if (!asked) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!slot.current?.contains(target) && !panel.current?.contains(target))
        ask(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") ask(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [asked]);

  const use = (result: Result, price: number, from: Element | null) => {
    const paid = table.use(act, result, price);
    flyPrice(from, act.resource, paid);
    close();
    setCount(usual);
    // What stays on or rests says so by itself.
    if (result === "failure") tell({ label: "Nieudane", isFailed: true });
    else if (!act.stays && result !== "ended")
      tell({
        label:
          act.calls && count
            ? `+${count} ${count === 1 ? "istota" : plural(count, "istota", "istoty", "istot")}`
            : (act.done ?? (result === "success" ? "Udane" : "Użyte")),
        isFailed: false,
      });
  };

  const missing = (price: number) => price > (table.pools[act.resource] ?? 0);

  /** Does it at once when there is nothing to ask. */
  const status = table.statusOf(act.id);
  const start = (from: Element | null) => {
    if (status.kind === "on" && !status.isDue) return use("ended", 0, from);
    const isPlain =
      status.kind === "ready" &&
      act.isCertain &&
      !act.options &&
      !act.per &&
      !act.calls &&
      act.cost !== null;
    if (isPlain) return use("certain", act.cost ?? 0, from);
    ask(true);
  };

  const questionNow = (): Question => {
    const one = (
      result: Result,
      label: string,
      tone: Choice["tone"],
      price: number,
      extra?: Partial<Choice>,
    ): Choice => ({
      key: label,
      label,
      tone,
      price: { resource: act.resource, amount: priceOf(act, price, result) },
      isMissing: missing(price),
      onPick: (from) => use(result, price, from),
      ...extra,
    });
    if (status.kind === "on")
      return {
        key: "due",
        title: name,
        choices: [
          one("upkeep", "Podtrzymaj", "info", act.stays?.upkeep ?? 0),
          one("ended", "Zakończ", "neutral", 0),
        ],
      };
    if (act.options)
      return {
        key: "options",
        title: name,
        choices: act.options.map(({ label, cost }) =>
          one("certain", label, "accent", cost),
        ),
      };
    const number = count ?? 0;
    const price =
      act.cost === null ? number : act.cost * (act.per ? number : 1);
    const counted = act.calls ?? act.per;
    return {
      key: "result",
      title: name,
      stepper:
        counted || act.cost === null
          ? {
              label: counted?.label ?? "Koszt",
              value: count,
              min: 1,
              max: counted?.max ?? 30,
              onChange: setCount,
            }
          : undefined,
      choices: [
        one(
          act.isCertain ? "certain" : "success",
          act.isCertain ? (act.verb ?? "Użyj") : "Udane",
          "success",
          price,
          {
            isWaiting: count === null,
            onPick: (from) =>
              count === null
                ? askForCount(from)
                : use(act.isCertain ? "certain" : "success", price, from),
          },
        ),
        ...(act.isCertain ? [] : [one("failure", "Nieudane", "danger", price)]),
      ],
    };
  };

  const question = asked ? questionNow() : undefined;
  // The way out needs what was asked, not what it would say now.
  const lastQuestion = useRef<Question>(undefined);
  if (question) lastQuestion.current = question;
  const [isShown, isLeaving] = useLeaving(question ? true : undefined);
  const visible = question ?? (isShown ? lastQuestion.current : undefined);

  const face = faceOf(act, status, act.verb ?? "Użyj");
  const canUndo = act.id === table.last?.act.id;
  const cheapest =
    act.cost === null
      ? 1
      : Math.min(act.cost, ...(act.options ?? []).map(({ cost }) => cost));
  const isShort = face.kind === "ready" && missing(cheapest);
  const isOff = status.kind === "rest" || isShort;
  const undo = () => {
    if (!table.last) return;
    flyBack(slot.current, table.last.act.resource, table.last.paid);
    tell(undefined);
    table.undo();
  };
  const askProps = visible && {
    question: visible,
    isLeaving,
    slot,
    panel,
  };
  const main = (
    <PlainButton
      className={s.main}
      aria-pressed={face.kind === "on" || undefined}
      aria-expanded={question ? true : undefined}
      aria-label={`${face.label}: ${name}`}
      aria-disabled={isOff || undefined}
      onClick={() => {
        if (isOff) return;
        tell(undefined);
        if (question) return close();
        start(slot.current);
      }}
    >
      <Swap id={told ? `told-${told.label}` : `${face.kind}-${face.label}`}>
        {told ? (
          <span className={s.face}>
            {told.isFailed ? <X size={14} /> : <Check size={14} />}
            {told.label}
          </span>
        ) : (
          <span className={s.face}>
            {face.kind === "rest" ? <Hourglass size={13} /> : null}
            {face.label}
          </span>
        )}
      </Swap>
      {face.kind === "on" ? <span className={s.end}>Zakończ</span> : null}
    </PlainButton>
  );

  return (
    <div
      ref={slot}
      className={s.slot}
      data-face={told ? (told.isFailed ? "failed" : "done") : face.kind}
      data-open={question ? true : undefined}
      data-off={isOff || undefined}
    >
      <div className={s.button} data-undo={(canUndo && !told) || undefined}>
        {status.kind !== "ready" && status.of ? (
          <i
            className={s.time}
            style={
              {
                "--of": status.of,
                "--share":
                  status.kind === "rest"
                    ? (status.of - (status.left ?? 0)) / status.of
                    : (status.left ?? 0) / status.of,
              } as CSSProperties
            }
          />
        ) : null}
        {isShort ? <Tooltip label="Za mało na koszt">{main}</Tooltip> : main}
        <Tooltip label="Cofnij">
          <PlainButton
            className={s.undo}
            aria-label={`Cofnij: ${name}`}
            inert={!canUndo || !!told}
            onClick={undo}
          >
            <Undo2 size={15} />
          </PlainButton>
        </Tooltip>
      </div>
      {place === "split" && visible ? (
        <section
          ref={panel}
          key={visible.key}
          className={s.split}
          data-leaving={isLeaving || undefined}
          data-ask
          aria-label={visible.title}
        >
          <Choices question={visible} />
        </section>
      ) : null}
      {place === "bubble" && askProps ? <Bubble {...askProps} /> : null}
    </div>
  );
}
