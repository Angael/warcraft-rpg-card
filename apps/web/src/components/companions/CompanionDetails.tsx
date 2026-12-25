/**
 * What a companion can do, only to read: movement, defence, attack, chances, characteristics and abilities, worked
 * out with its owner's values. Nothing here knows whose character is open, so the campaign shows other players'
 * companions with it too.
 * Used by CompanionCard and the campaign's PartySheetDialog. Editing belongs to CompanionCard.
 */
import { FormulaText } from "@/components/shared/FormulaText";
import type {
  Boost,
  ModifiedBlock,
} from "@/domain/companions/companionModifications";
import {
  type CompanionView,
  raisedStat,
  statNumber,
} from "@/domain/companions/companionStats";
import type { DerivedRiding } from "@/domain/engine/riding";
import type { FormulaValues } from "@/lib/formula";
import type { CompanionStatKey } from "@/types/companions";
import { CHARACTERISTICS } from "@/types/enums";
import { PlainButton, cx } from "@/ui";
import { ChevronDown, PawPrint } from "lucide-react";
import { Fragment, type ReactNode, useId, useState } from "react";
import { Boosted, BoostedValue, resolvedText } from "./BoostedValue";
import s from "./CompanionDetails.module.css";

/** Portrait, or a paw for a creature of the player's own. */
export function CompanionPortrait({
  image,
  className,
}: { image?: string; className?: string }) {
  return (
    <span className={cx(s.portrait, className)}>
      {image ? (
        <img src={image} alt="" loading="lazy" />
      ) : (
        <PawPrint size={22} aria-hidden />
      )}
    </span>
  );
}

/** "Koń bitewny · Bojowy · rozmiar: duży" */
export const kindLine = ({ kindName, block, creature }: CompanionView) =>
  [
    kindName,
    creature?.mount?.role ?? (block.type || creature?.group),
    block.size && `rozmiar: ${block.size.toLocaleLowerCase("pl")}`,
  ]
    .filter(Boolean)
    .join(" · ");

const REACTIONS: readonly [
  Exclude<CompanionStatKey, "attack" | "heaviestArmor">,
  string,
][] = [
  ["dodge", "Unik"],
  ["parry", "Parada"],
  ["endurance", "Wytrzymałość"],
  ["focus", "Koncentracja"],
  ["perception", "Spostrzegawczość"],
  ["stealth", "Ukrycie"],
];

/** Label and value lines, like a ledger; absent values are left out. */
function Figures({
  items,
  className,
}: { items: readonly [string, ReactNode][]; className?: string }) {
  return (
    <dl className={cx(s.figures, className)}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Attack({
  attack,
  boosts: { attackDamage, attackChance },
  values,
}: {
  attack: string;
  boosts: ModifiedBlock["boosts"];
  values: FormulaValues | null;
}) {
  const changed = [
    ["Obrażenia", attackDamage] as const,
    ["Szansa", attackChance] as const,
  ].flatMap(([label, boost]) => (boost ? [{ label, boost }] : []));
  const base = changed[0]?.boost.base;
  return (
    <p className={s.attack}>
      <small>Atak podstawowy</small>
      <span>
        {changed.length ? (
          <Boosted
            down={changed.every(({ boost }) =>
              boost.parts.some(({ amount }) => amount.startsWith("-")),
            )}
            tooltip={
              <div className={s.attackSources}>
                {base ? (
                  <span>
                    Bez modyfikacji: <FormulaText text={base} values={values} />
                  </span>
                ) : null}
                {changed.map(({ label, boost: { set, parts } }) => (
                  <span key={label}>
                    {label}{" "}
                    {set === undefined
                      ? parts[0]?.amount.replace(/-/g, "−")
                      : `ustawione na ${set}`}
                  </span>
                ))}
              </div>
            }
          >
            {resolvedText(attack, values)}
          </Boosted>
        ) : (
          <FormulaText text={attack} values={values} />
        )}
      </span>
    </p>
  );
}

export function CompanionDetails({
  view: { block, boosts },
  values,
  saddle = null,
  compact = false,
  armor,
  children,
}: {
  view: CompanionView;
  /** The owner's; null leaves formulas as they are written. */
  values: FormulaValues | null;
  /** The rider's bonuses while somebody rides it. */
  saddle?: DerivedRiding | null;
  /** Characteristics wait with the abilities until they are opened. */
  compact?: boolean;
  /** Replaces the plain Pancerz (the barding picker). */
  armor?: ReactNode;
  /** Between the numbers and the abilities. */
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const abilitiesId = useId();
  const { stats } = block;
  const shown = (value: string, boost: Boost | undefined) => (
    <BoostedValue value={value} boost={boost} values={values} />
  );
  /** Riding adds to a number, on top of a modification if there is one. */
  const ridden = (stat: "courage" | "stamina", amount: number) => {
    const value = raisedStat(stats[stat], amount, values);
    const boost = boosts[stat];
    return (
      value &&
      shown(
        value,
        boost && amount && statNumber(stats[stat], values) !== null
          ? {
              ...boost,
              parts: [
                ...boost.parts,
                { label: "W siodle", amount: `+${amount}` },
              ],
            }
          : boost,
      )
    );
  };

  const facts: [string, ReactNode][] = [];
  if (stats.move)
    facts.push([
      stats.run || stats.charge ? "Ruch / szarża / bieg" : "Ruch",
      [stats.move, stats.charge, stats.run]
        .slice(0, stats.run ? 3 : stats.charge ? 2 : 1)
        .map((value, index) => {
          const key = (["move", "charge", "run"] as const)[index]!;
          return (
            <Fragment key={key}>
              {index ? " / " : null}
              {value ? shown(value, boosts[key]) : "–"}
            </Fragment>
          );
        }),
    ]);
  if (armor) facts.push(["Pancerz", armor]);
  else if (stats.armor)
    facts.push(["Pancerz", shown(stats.armor, boosts.armor)]);
  const courage = ridden("courage", saddle?.mountCourage ?? 0);
  if (courage) facts.push(["Odwaga", courage]);
  if (stats.reactions)
    facts.push(["Reakcje", shown(stats.reactions, boosts.reactions)]);
  const stamina = ridden("stamina", saddle?.mountStamina ?? 0);
  if (stamina) facts.push(["Kondycja", stamina]);

  const reactions = REACTIONS.flatMap(([key, label]): [string, ReactNode][] => {
    const value = stats[key];
    return value ? [[label, shown(value, boosts[key])]] : [];
  });
  const characteristics = CHARACTERISTICS.flatMap(
    (stat): [string, ReactNode][] => {
      const value = block.characteristics[stat];
      return value ? [[stat, shown(value, boosts[stat])]] : [];
    },
  );

  return (
    <>
      {facts.length ? <Figures items={facts} className={s.facts} /> : null}
      {stats.attack ? (
        <Attack attack={stats.attack} boosts={boosts} values={values} />
      ) : null}
      {reactions.length ? <Figures items={reactions} /> : null}
      {characteristics.length && (!compact || open) ? (
        <Figures items={characteristics} className={s.characteristics} />
      ) : null}
      {children}
      {block.abilities.length ? (
        <div className={s.abilities}>
          <PlainButton
            className={s.abilitiesToggle}
            aria-expanded={open}
            aria-controls={abilitiesId}
            onClick={() => setOpen(!open)}
          >
            <span>
              <b>Cechy i zdolności</b>
              {open ? null : (
                <small>
                  {block.abilities
                    .map((ability) => ability.name)
                    .filter(Boolean)
                    .join(", ")}
                </small>
              )}
            </span>
            <ChevronDown size={16} aria-hidden />
          </PlainButton>
          <ul id={abilitiesId} hidden={!open}>
            {block.abilities.map((ability, index) => (
              <li key={`${index}:${ability.name}`}>
                {ability.name ? <b>{ability.name}. </b> : null}
                <FormulaText text={ability.text} values={values} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}
