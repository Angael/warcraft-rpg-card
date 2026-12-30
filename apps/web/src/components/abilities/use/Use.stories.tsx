/**
 * #164: one button for using any ability, in three designs that differ in where its question shows. Both places where
 * a player has abilities (Walka, Zdolności) are here at once on the same state; on a narrow screen they are tabs.
 * Click through a whole turn: use, undo, "Następna tura".
 */
import dock from "@/campaign/components/TurnDock.module.css";
import {
  AbilityList,
  type AbilityListItem,
} from "@/components/abilities/AbilityList";
import { splitSpellStats } from "@/components/abilities/abilitySpellStats";
import { abilityTextView } from "@/components/abilities/abilityText";
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import type { ResourceKey } from "@/components/shared/resourceVisuals";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { type ChanceBonus, resolveChance } from "@/lib/formula";
import { lessMotion } from "@/lib/lessMotion";
import { Button, Segmented, toneVar } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import s from "./Use.module.css";
import { type Place, Swap, UseButton } from "./UseButton";
import { ACTS, type DemoTable, type Status, useDemoTable } from "./demoTable";
import { FLIGHT } from "./flights";

const VALUES = {
  WS: 51,
  STR: 52,
  AGY: 38,
  STA: 40,
  INT: 44,
  SPT: 45,
  CHA: 40,
  PER: 38,
  UM: 58,
  MBB: 20,
};
const STANCE = ACTS.find(({ stays }) => stays?.isStance)?.id ?? "";
const abilityIds = [...new Set(ACTS.map(({ abilityId }) => abilityId))];
const POOLS = ["health", "energy", "rage", "preparation"] as const;

const chanceOf = (id: string, bonuses: readonly ChanceBonus[]) => {
  const { description } = resolveAbility({ abilityId: id });
  const raw =
    splitSpellStats(abilityTextView(description).stats).chance?.value ?? "";
  const formula = resolveChance(raw, VALUES, bonuses).find(
    (part) => part.type === "formula",
  );
  const chance = Number(formula?.result);
  return Number.isFinite(chance) ? chance : undefined;
};

const itemsFor = (table: DemoTable): AbilityListItem[] =>
  abilityIds.map((abilityId, index) => {
    const isBoosted =
      table.statusOf(STANCE).kind === "on" &&
      abilityId === "ability:orez:heroiczny_cios";
    return {
      key: abilityId,
      index,
      ability: resolveAbility({ abilityId }),
      derived: {
        stats: [],
        modifications: [],
        legacy: false,
        chanceBonuses: isBoosted ? [{ label: "Stan bitewny", amount: 5 }] : [],
        chanceChanged: isBoosted,
      },
    };
  });

/** Waits for the price in flight, then takes it with a bump. */
function PoolCount({ name, value }: { name: ResourceKey; value: number }) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[name];
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (shown === value) return;
    const isLess = value < shown;
    const timer = setTimeout(
      () => {
        setShown(value);
        if (!lessMotion())
          ref.current?.animate(
            [
              { scale: 1 },
              { scale: isLess ? 0.86 : 1.2, offset: 0.3 },
              { scale: 1.06, offset: 0.65 },
              { scale: 1 },
            ],
            { duration: 380, easing: "ease-out" },
          );
      },
      isLess && !lessMotion() ? FLIGHT - 60 : 0,
    );
    return () => clearTimeout(timer);
  }, [value, shown]);
  return (
    <span
      ref={ref}
      className={s.pool}
      data-pool={name}
      style={{ "--tone": toneVar(tone) } as CSSProperties}
    >
      <Icon size={18} aria-hidden />
      <Swap id={String(shown)}>{shown}</Swap>
    </span>
  );
}

/** The bar of the real TurnDock, with room for the question in it. */
function Dock({ onEnd }: { onEnd: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isAsking, setAsking] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const look = () =>
      setAsking(!!el.querySelector("[data-ask]:not([data-leaving])"));
    const observer = new MutationObserver(look);
    observer.observe(el, {
      childList: true,
      subtree: true,
      attributeFilter: ["data-leaving"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className={s.dockPlace} data-asking={isAsking || undefined}>
      <aside className={dock.root} data-my-turn>
        <div className={dock.card}>
          <div ref={ref} className={s.dockBar} data-use-dock>
            <div className={s.dockTurn}>
              <span className={dock.who}>
                <span className={dock.name}>Twoja tura</span>
                <span className={dock.hint}>Runda 3</span>
              </span>
              <Button onClick={onEnd}>Zakończ turę</Button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Page({ place }: { place: Place }) {
  const table = useDemoTable();
  const [view, setView] = useState("battle");
  const items = itemsFor(table);
  const list = (mode: "battle" | "manage"): ReactNode => (
    <AbilityList
      groups={[{ key: "all", items }]}
      mode={mode}
      packed={mode === "manage"}
      values={VALUES}
      renderUse={({ ability, derived }) => (
        <UseButton
          name={ability.name}
          acts={ACTS.filter(({ abilityId }) => abilityId === ability.abilityId)}
          table={table}
          chance={
            chanceOf(ability.abilityId ?? "", derived?.chanceBonuses ?? []) ??
            63
          }
          place={place}
        />
      )}
    />
  );
  return (
    <div className={s.page}>
      <div className={s.bar}>
        <strong>Tura {table.turn}</strong>
        {POOLS.map((key) => (
          <PoolCount key={key} name={key} value={table.pools[key] ?? 0} />
        ))}
        <Button size="sm" variant="light" onClick={table.nextTurn}>
          Następna tura
        </Button>
      </div>
      <div className={s.tabs}>
        <Segmented
          aria-label="Widok"
          fullWidth
          value={view}
          onChange={setView}
          options={[
            { value: "battle", label: "Walka" },
            { value: "manage", label: "Zdolności" },
          ]}
        />
      </div>
      <div className={s.views}>
        <section
          className={s.view}
          data-current={view === "battle" || undefined}
        >
          <h3>Zakładka Walka</h3>
          {list("battle")}
        </section>
        <section
          className={s.view}
          data-current={view === "manage" || undefined}
        >
          <h3>Zakładka Zdolności</h3>
          {list("manage")}
        </section>
      </div>
      {place === "dock" ? <Dock onEnd={table.nextTurn} /> : null}
    </div>
  );
}

const meta = {
  title: "Sheet/Abilities/Use (#164)",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;

/** The button parts into the two results in its own row. Nothing opens, nothing covers the text. */
export const A_Rozdzielenie: StoryObj = {
  name: "A · Guzik się dzieli",
  render: () => <Page place="split" />,
};

/** A bubble grows out of the button over the text: more room, the chance drawn as a track. */
export const B_Dymek: StoryObj = {
  name: "B · Dymek z guzika",
  render: () => <Page place="bubble" />,
};

/** The turn dock, already on screen in a fight, turns over and asks. It takes no more of the screen. */
export const C_PasekTury: StoryObj = {
  name: "C · Pasek tury pyta",
  render: () => <Page place="dock" />,
};

const HIT = ACTS[0]!;
const STORM = ACTS.find(({ stays }) => stays?.upkeep)!;
const DRINK = ACTS.find(({ cooldown }) => cooldown)!;
const FACES: [string, (typeof ACTS)[number], Status, boolean?][] = [
  ["Gotowa", HIT, { kind: "ready" }],
  ["Właśnie użyta", HIT, { kind: "ready" }, true],
  ["Stan gotowy", ACTS[1]!, { kind: "ready" }],
  ["Stan włączony", ACTS[1]!, { kind: "on" }],
  ["Stan właśnie włączony", ACTS[1]!, { kind: "on" }, true],
  ["Trwa 3 tury z 4", STORM, { kind: "on", left: 3, of: 4 }],
  ["Do podtrzymania", STORM, { kind: "on", left: 3, of: 4, isDue: true }],
  ["Odnawia się", DRINK, { kind: "rest", left: 3, of: 4 }],
  ["Odnawia się poza turami", DRINK, { kind: "rest", until: "Za godzinę" }],
];

/** Every state of the one button, in its one size. */
export const Stany: StoryObj = {
  name: "Stany guzika",
  render: function Render() {
    const table = useDemoTable();
    return (
      <div className={s.faces}>
        {FACES.map(([label, act, status, isLast]) => (
          <div key={label}>
            {label}
            <UseButton
              name={label}
              acts={[act]}
              chance={63}
              place="split"
              table={{
                ...table,
                statusOf: () => status,
                last: isLast
                  ? {
                      key: 1,
                      act,
                      result: "certain",
                      paid: 0,
                      before: { pools: {}, statuses: {} },
                    }
                  : undefined,
              }}
            />
          </div>
        ))}
      </div>
    );
  },
};
