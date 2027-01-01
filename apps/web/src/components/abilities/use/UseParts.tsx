/**
 * Why: the pieces the "use" button is drawn from: a price, a number with − and +, the answers, the creatures to come,
 * and how much is left in the backpack. They only show and report; what a click does is in UseButton.tsx.
 * Use in: UseButton.tsx, and `stockOf` beside the words about the action.
 */

import { BonesSelect } from "@/components/companions/IdentityFields";
import {
  RESOURCE_VISUALS,
  type ResourceKey,
  resourceVisual,
} from "@/components/shared/resourceVisuals";

import { type Coin, countOf, itemsOf } from "@/domain/abilities/things/things";

import { statusOf } from "@/domain/abilities/use/useStatus";
import { type OwnUse, type Price, chargeOf } from "@/domain/abilities/use/uses";

import { UNDEAD_MOUNT_ID } from "@/domain/companions/creatureCatalog";
import { lessMotion } from "@/lib/lessMotion";
import { plural } from "@/lib/plural";

import { PlainButton, Select, Tooltip, toneVar } from "@/ui";
import { CHARGE_RULES, THING_RULES, isThingId } from "@wrpg/handbook";
import { Coins, Minus, Package, Plus } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";
import s from "./Use.module.css";

import type { UseTable } from "./useTable";

/** More than any rule gives; a longer row of creatures is a slip of the finger. */
export const MOST_CREATURES = 12;
export const isCoin = (resource: Price["resource"]): resource is Coin =>
  resource === "silver" || resource === "gold";

export interface Choice {
  key: string;
  label: string;
  tone: "success" | "danger" | "accent" | "info" | "neutral";
  prices?: Price[];
  isMissing?: boolean;
  /** Pale until the number is given. */
  isWaiting?: boolean;
  onPick: (from: Element) => void;
}

export interface Stepper {
  label: string;
  /** null: not said yet, and nothing succeeds without it. */
  value: number | null;
  min: number;
  max: number;
  onChange: (value: number | null) => void;
}

const visualOf = (resource: Price["resource"]) => {
  if (isThingId(resource)) return { icon: Package, tone: "neutral" as const };
  if (isCoin(resource)) return { icon: Coins, tone: "warning" as const };
  const charge = chargeOf(resource);
  if (charge) return resourceVisual(CHARGE_RULES[charge]);
  return RESOURCE_VISUALS[
    Object.hasOwn(RESOURCE_VISUALS, resource)
      ? (resource as ResourceKey)
      : "other"
  ];
};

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

function PriceTag({ resource, amount }: Price) {
  const visual = visualOf(resource);
  const { icon: Icon, tone } = visual;
  if (!amount) return null;
  return (
    <span
      className={s.price}
      style={
        {
          "--tone": ("color" in visual && visual.color) || toneVar(tone),
        } as CSSProperties
      }
    >
      <Swap id={String(amount)}>−{amount}</Swap>
      <Icon size={13} aria-hidden />
    </span>
  );
}

/** How many. It may start empty: then the first "+" or a typed number says it. */
export function Count({ label, value, min, max, onChange }: Stepper) {
  const nudge = (by: number) =>
    onChange(
      value === null
        ? Math.max(1, min)
        : Math.min(max, Math.max(min, value + by)),
    );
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
export const askForCount = (from: Element) => {
  const field = from
    .closest("[data-ask]")
    ?.querySelector<HTMLElement>("[data-empty]");
  field?.querySelector("input")?.focus();
  if (!lessMotion())
    field?.animate?.(
      [0, -6, 5, -3, 2, 0].map((x) => ({ translate: `${x}px 0` })),
      { duration: 340, easing: "ease-out" },
    );
};

export function Choices({ choices }: { choices: Choice[] }) {
  return (
    <span className={s.choices}>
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
          {choice.label}
          {choice.prices?.map((price) => (
            <PriceTag key={price.resource} {...price} />
          ))}
        </PlainButton>
      ))}
    </span>
  );
}

/** What makes the price other than usual: in a storm, under a roof. */
export function Variants({
  options,
  picked,
  onPick,
}: {
  options: NonNullable<OwnUse["options"]>;
  picked: string | undefined;
  onPick: (id: string | undefined) => void;
}) {
  return (
    <span className={s.variants}>
      {options.map(({ id, label }) => (
        <PlainButton
          key={id}
          className={s.variant}
          aria-pressed={picked === id}
          onClick={() => onPick(picked === id ? undefined : id)}
        >
          {label}
        </PlainButton>
      ))}
    </span>
  );
}

/** What is asked for each phrase of the rule that calls creatures. */
export interface Calling {
  creatureId: string;
  count: number | null;
  bones?: string;
}

/** The rule gives exactly one creature a use, so its number is no question. */
export const isOnlyOne = ({ calls, per }: OwnUse) =>
  calls?.length === 1 && (per?.max === 1 || calls[0]?.fixed === true);

/** Which creature, or whose bones, has to be said. */
export const isWhoAsked = ({ calls = [] }: OwnUse) =>
  calls.some(
    ({ creatures }) =>
      creatures.length > 1 || creatures[0]?.id === UNDEAD_MOUNT_ID,
  );

export const usualCalling = (use: OwnUse): Calling[] =>
  (use.calls ?? []).map(({ creatures, usual }, i) => ({
    creatureId: creatures[0]?.id ?? "",
    count: isOnlyOne(use) ? 1 : i && !use.isTogether ? 0 : usual,
  }));

/** One row a phrase: which creature, when there is a choice, and how many. */
export function Callings({
  use,
  value,
  onChange,
}: { use: OwnUse; value: Calling[]; onChange: (value: Calling[]) => void }) {
  const { calls = [], per } = use;
  const isMany = calls.length > 1;
  return calls.map(({ creatures }, i) => {
    const now = value[i];
    if (!now) return null;
    const set = (change: Partial<Calling>) =>
      onChange(value.map((it, j) => (i === j ? { ...it, ...change } : it)));
    const [only] = creatures;
    return (
      <div key={i} className={s.calling}>
        {creatures.length > 1 ? (
          <Select
            size="sm"
            className={s.creature}
            aria-label="Kto ma przybyć"
            value={now.creatureId}
            onChange={(creatureId) => set({ creatureId })}
            options={creatures.map(({ id, name }) => ({
              value: id,
              label: name,
            }))}
          />
        ) : isMany ? (
          <span className={s.creature}>{only?.name}</span>
        ) : null}
        {now.creatureId === UNDEAD_MOUNT_ID ? (
          <BonesSelect value={now.bones} onChange={(bones) => set({ bones })} />
        ) : null}
        {isOnlyOne(use) ? null : (
          <Count
            label={isMany ? `Ile istot: ${only?.name}` : "Ile istot"}
            value={now.count}
            min={isMany ? 0 : 1}
            max={per?.max ?? MOST_CREATURES}
            onChange={(count) => set({ count })}
          />
        )}
      </div>
    );
  });
}

/**
 * How much of what the action takes is in the backpack, or how many hits are left of what it put on. It stands with the
 * words about the action, not at the button: the button keeps its place and size. Null when there is nothing to count.
 */
export const stockOf = (use: OwnUse, table: UseTable) => {
  const { character, now } = table;
  const record = character.uses?.[use.key];
  const isOn =
    statusOf(use, record, now, character.activeStanceId).kind === "on";
  const hits = isOn ? record?.on?.hits : undefined;
  if (hits)
    return (
      <span className={s.stock} data-hits>
        <span>
          Zostało <Swap id={String(hits)}>{hits}</Swap>{" "}
          {plural(hits, "trafienie", "trafienia", "trafień")}
        </span>
        <Tooltip label="Trafienie zatrutą bronią">
          <PlainButton
            aria-label={`${use.name}: jedno trafienie mniej`}
            onClick={() => table.wear(use.key)}
          >
            <Minus size={13} />
          </PlainButton>
        </Tooltip>
      </span>
    );
  const things = thingsOf(use).filter(
    (thing) => THING_RULES[thing].isMade || countOf(character, thing),
  );
  if (!things.length) return null;
  return things.map((thing) => {
    const count = countOf(character, thing);
    const names = itemsOf(character, thing)
      .map((item) => `${item.name} × ${item.count}`)
      .join(", ");
    const chip = (
      <span key={thing} className={s.stock}>
        <span>
          {use.makes || things.length > 1
            ? THING_RULES[thing].name
            : "W plecaku"}{" "}
          <Swap id={String(count)}>{count}</Swap>
        </span>
      </span>
    );
    return names ? (
      <Tooltip key={thing} label={names}>
        {chip}
      </Tooltip>
    ) : (
      chip
    );
  });
};

/** Things of the backpack the action takes. */
export const thingsOf = ({ prices, once = [], options = [] }: OwnUse) => [
  ...new Set(
    [
      ...prices,
      ...once,
      ...options.flatMap((it) => [...it.prices, ...(it.once ?? [])]),
    ].flatMap(({ resource }) => (isThingId(resource) ? [resource] : [])),
  ),
];
