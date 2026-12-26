/**
 * What a companion can do, only to read: movement, defence, attack, chances, characteristics and abilities, worked
 * out with its owner's values. Nothing here knows whose character is open, so the campaign shows other players'
 * companions with it too.
 * Used by CompanionCard and the campaign's PartySheetDialog. Editing belongs to CompanionCard.
 */
import { FormulaText } from "@/components/shared/FormulaText";
import type { EditedStat } from "@/domain/companions/companionEdits";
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
import type { CompanionStatKey, ModifiedStat } from "@/types/companions";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";
import { IconButton, cx } from "@/ui";
import { PawPrint, Pencil } from "lucide-react";
import { Fragment, type ReactNode } from "react";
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

/** Physical damage is the usual kind, so only other kinds are named; an attack with both names each. */
const attackText = (attack: string) =>
  /\[(?!fizyczne\])/.test(attack)
    ? attack
    : attack
        .replace(/\s*\[fizyczne\],?/g, ",")
        .replace(/,(?=\s*(?:[.,;]|$))/g, "");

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

/**
 * Makes a shown value one that can be changed; `quiet` shows it without its calculation, while the editor is open.
 */
export type EditValue = (
  stat: EditedStat,
  label: string,
  value: (quiet: boolean) => ReactNode,
) => ReactNode;

const readOnly: EditValue = (_stat, _label, value) => value(false);

function Attack({
  attack,
  boosts: { attackDamage, attackChance },
  values,
  edit = readOnly,
}: {
  attack: string;
  boosts: ModifiedBlock["boosts"];
  values: FormulaValues | null;
  edit?: EditValue;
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
        {edit("attack", "Atak podstawowy", (quiet) =>
          changed.length ? (
            <Boosted
              quiet={quiet}
              focusable={edit === readOnly}
              down={changed.every(({ boost }) =>
                boost.parts.some(({ amount }) => amount.startsWith("-")),
              )}
              tooltip={
                <div className={s.attackSources}>
                  {base ? (
                    <span>
                      Bez modyfikacji:{" "}
                      <FormulaText text={base} values={values} />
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
          ) : quiet ? (
            resolvedText(attack, values)
          ) : (
            <FormulaText text={attack} values={values} />
          ),
        )}
      </span>
    </p>
  );
}

export function CompanionDetails({
  view: { block, boosts },
  values,
  saddle = null,
  battle = false,
  edit,
  onEditAbilities,
}: {
  view: CompanionView;
  /** The owner's; null leaves formulas as they are written. */
  values: FormulaValues | null;
  /** The rider's bonuses while somebody rides it. */
  saddle?: DerivedRiding | null;
  /** In a fight nobody packs bags: no Udźwig. */
  battle?: boolean;
  /** Absent: only to read. */
  edit?: EditValue;
  onEditAbilities?: () => void;
}) {
  const { stats } = block;
  const editable = edit ?? readOnly;
  const shown = (
    stat: ModifiedStat,
    label: string,
    value: string,
    boost: Boost | undefined = boosts[stat],
  ) =>
    editable(stat, label, (quiet) => (
      <BoostedValue
        quiet={quiet}
        value={value}
        boost={boost}
        values={values}
        focusable={!edit}
      />
    ));
  /** Riding adds to a number, on top of a modification if there is one. */
  const ridden = (
    stat: "courage" | "stamina",
    label: string,
    amount: number,
  ) => {
    const value = raisedStat(stats[stat], amount, values);
    const boost = boosts[stat];
    return (
      value &&
      shown(
        stat,
        label,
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
          const label = ["Ruch", "Szarża", "Bieg"][index]!;
          return (
            <Fragment key={key}>
              {index ? " / " : null}
              {shown(key, label, value ?? "–")}
            </Fragment>
          );
        }),
    ]);
  // Armour is often given by somebody, so there is always a number to click.
  if (stats.armor || edit)
    facts.push(["Pancerz", shown("armor", "Pancerz", stats.armor ?? "0")]);
  const courage = ridden("courage", "Odwaga", saddle?.mountCourage ?? 0);
  if (courage) facts.push(["Odwaga", courage]);
  // One reaction is what everybody has.
  if (stats.reactions && (stats.reactions !== "1" || boosts.reactions))
    facts.push([
      "Reakcje",
      shown("reactions", "Akcje reakcji", stats.reactions),
    ]);
  const stamina = ridden("stamina", "Kondycja", saddle?.mountStamina ?? 0);
  if (stamina) facts.push(["Kondycja", stamina]);
  if (stats.capacity && !battle)
    facts.push(["Udźwig", shown("capacity", "Udźwig", stats.capacity)]);

  const reactions = REACTIONS.flatMap(([key, label]): [string, ReactNode][] => {
    const value = stats[key];
    return value ? [[label, shown(key, label, value)]] : [];
  });
  const characteristics = CHARACTERISTICS.flatMap(
    (stat): [string, ReactNode][] => {
      const value = block.characteristics[stat];
      return value
        ? [[stat, shown(stat, CHARACTERISTIC_NAMES[stat], value)]]
        : [];
    },
  );

  return (
    <>
      {facts.length ? <Figures items={facts} className={s.facts} /> : null}
      {stats.attack ? (
        <Attack
          attack={attackText(stats.attack)}
          boosts={boosts}
          values={values}
          edit={edit}
        />
      ) : null}
      {reactions.length ? <Figures items={reactions} /> : null}
      {characteristics.length ? (
        <Figures items={characteristics} className={s.characteristics} />
      ) : null}
      {block.abilities.length || onEditAbilities ? (
        <section className={s.abilities} aria-label="Cechy i zdolności">
          <header>
            <b>Cechy i zdolności</b>
            {onEditAbilities ? (
              <IconButton
                tooltip="Zmień cechy i zdolności"
                onClick={onEditAbilities}
              >
                <Pencil size={14} />
              </IconButton>
            ) : null}
          </header>
          {block.abilities.length ? (
            <ul>
              {block.abilities.map((ability, index) => (
                <li key={`${index}:${ability.name}`}>
                  {ability.name ? <b>{ability.name}. </b> : null}
                  <FormulaText text={ability.text} values={values} />
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}
    </>
  );
}
