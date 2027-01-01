/**
 * What a companion can do, only to read: movement, defence, attack, chances, characteristics and abilities, worked
 * out with its owner's values. Nothing here knows whose character is open, so the campaign shows other players'
 * companions with it too.
 * A figure that can be changed is a raised tile, clicked anywhere; without `edit` it lies flat.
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
import type { CatalogCreature } from "@/domain/companions/creatureCatalog";
import type { DerivedRiding } from "@/domain/engine/riding";
import type { FormulaValues } from "@/lib/formula";
import type { CompanionStatKey, ModifiedStat } from "@/types/companions";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";
import { PlainButton, cx } from "@/ui";
import { Cog, Landmark, PawPrint, Pencil } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Boosted, BoostedValue, resolvedText } from "./BoostedValue";
import s from "./CompanionDetails.module.css";

/** Portrait, or a paw for a creature of the player's own. */
export function CompanionPortrait({
  image,
  standing,
  className,
}: {
  image?: string;
  /** A thing, not a creature (creatureCatalog.ts). */
  standing?: CatalogCreature["standing"];
  className?: string;
}) {
  const Icon = !standing ? PawPrint : standing === "station" ? Cog : Landmark;
  return (
    <span className={cx(s.portrait, className)} data-portrait>
      {image ? (
        <img src={image} alt="" loading="lazy" />
      ) : (
        <Icon size={22} aria-hidden />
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

const MOVEMENT = [
  ["move", "Ruch"],
  ["charge", "Szarża"],
  ["run", "Bieg"],
] as const;

/** Physical damage is the usual kind, so only other kinds are named; an attack with both names each. */
const attackText = (attack: string) =>
  /\[(?!fizyczne\])/.test(attack)
    ? attack
    : attack
        .replace(/\s*\[fizyczne\],?/g, ",")
        .replace(/,(?=\s*(?:[.,;]|$))/g, "");

/** A label with its number: one thing to click, and what a click changes. */
export interface EditedFigure {
  title: string;
  stats: readonly (readonly [EditedStat, string])[];
  className: string;
  /** `quiet` leaves the calculation out, while the editor is open. */
  children: (quiet: boolean) => ReactNode;
}
export type EditFigure = (figure: EditedFigure) => ReactNode;

function Figure({
  label,
  title = label,
  stats,
  edit,
  className,
  children,
}: {
  label: string;
  title?: string;
  stats: EditedFigure["stats"];
  edit?: EditFigure;
  className?: string;
  children: (quiet: boolean) => ReactNode;
}) {
  const content = (quiet: boolean) => (
    <>
      <span className={s.label}>{label}</span>
      <span className={s.value}>{children(quiet)}</span>
    </>
  );
  return edit ? (
    edit({
      title,
      stats,
      className: cx(s.figure, s.raised, className) ?? "",
      children: content,
    })
  ) : (
    <div className={cx(s.figure, className)}>{content(false)}</div>
  );
}

function AttackValue({
  attack,
  boosts: { attackDamage, attackChance },
  values,
  quiet,
  focusable,
}: {
  attack: string;
  boosts: ModifiedBlock["boosts"];
  values: FormulaValues | null;
  quiet: boolean;
  focusable: boolean;
}) {
  const changed = [
    ["Obrażenia", attackDamage] as const,
    ["Szansa", attackChance] as const,
  ].flatMap(([label, boost]) => (boost ? [{ label, boost }] : []));
  const base = changed[0]?.boost.base;
  if (!changed.length)
    return quiet ? (
      resolvedText(attack, values)
    ) : (
      <FormulaText text={attack} values={values} />
    );
  return (
    <Boosted
      quiet={quiet}
      focusable={focusable}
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
  );
}

export function CompanionDetails({
  view: { block, boosts },
  values,
  saddle = null,
  battle = false,
  edit,
  onEditAbilities,
  armorMark,
}: {
  view: CompanionView;
  /** The owner's; null leaves formulas as they are written. */
  values: FormulaValues | null;
  /** The rider's bonuses while somebody rides it. */
  saddle?: DerivedRiding | null;
  /** In a fight nobody packs bags: no Udźwig. */
  battle?: boolean;
  /** Absent: only to read. */
  edit?: EditFigure;
  onEditAbilities?: () => void;
  /** Beside Pancerz: there is barding to choose from. */
  armorMark?: ReactNode;
}) {
  const { stats } = block;
  const number = (
    stat: ModifiedStat,
    value: string,
    quiet: boolean,
    boost: Boost | undefined = boosts[stat],
  ) => (
    <BoostedValue
      quiet={quiet}
      value={value}
      boost={boost}
      values={values}
      focusable={!edit}
    />
  );
  const figure = (
    stat: ModifiedStat,
    label: string,
    value: string | undefined,
    {
      title = label,
      boost,
      className,
    }: { title?: string; boost?: Boost; className?: string } = {},
  ) =>
    value ? (
      <Figure
        key={stat}
        label={label}
        title={title}
        stats={[[stat, title]]}
        edit={edit}
        className={className}
      >
        {(quiet) => (
          <>
            {number(stat, value, quiet, boost)}
            {stat === "armor" ? armorMark : null}
          </>
        )}
      </Figure>
    ) : null;
  /** Riding adds to a number, on top of a modification if there is one. */
  const ridden = (
    stat: "courage" | "stamina",
    label: string,
    amount: number,
  ) => {
    const boost = boosts[stat];
    return figure(stat, label, raisedStat(stats[stat], amount, values), {
      className: s.fact,
      boost:
        boost && amount && statNumber(stats[stat], values) !== null
          ? {
              ...boost,
              parts: [
                ...boost.parts,
                { label: "W siodle", amount: `+${amount}` },
              ],
            }
          : boost,
    });
  };
  // Up to the last one it has: a creature may have Bieg alone, which reads "– / – / 14".
  const speeds = MOVEMENT.slice(
    0,
    stats.run ? 3 : stats.charge ? 2 : stats.move ? 1 : 0,
  );
  const reactions = REACTIONS.filter(([stat]) => stats[stat]);
  const characteristics = CHARACTERISTICS.filter(
    (stat) => block.characteristics[stat],
  );

  return (
    <>
      <div className={s.facts}>
        {speeds.length ? (
          <Figure
            label={speeds
              .map(([, name], index) => (index ? name.toLowerCase() : name))
              .join(" / ")}
            title="Ruch"
            stats={speeds}
            edit={edit}
            className={s.fact}
          >
            {(quiet) =>
              speeds.map(([stat], index) => (
                <Fragment key={stat}>
                  {index ? " / " : null}
                  {number(stat, stats[stat] ?? "–", quiet)}
                </Fragment>
              ))
            }
          </Figure>
        ) : null}
        {/* Armour is often given by somebody, so there is always a number to click. */}
        {figure("armor", "Pancerz", stats.armor ?? (edit ? "0" : undefined), {
          className: s.fact,
        })}
        {ridden("courage", "Odwaga", saddle?.mountCourage ?? 0)}
        {/* One reaction is what everybody has. */}
        {stats.reactions !== "1" || boosts.reactions
          ? figure("reactions", "Reakcje", stats.reactions, {
              title: "Akcje reakcji",
              className: s.fact,
            })
          : null}
        {ridden("stamina", "Kondycja", saddle?.mountStamina ?? 0)}
        {battle
          ? null
          : figure("capacity", "Udźwig", stats.capacity, { className: s.fact })}
      </div>
      {stats.attack || reactions.length ? (
        <div className={s.chances}>
          {stats.attack ? (
            <Figure
              label="Atak podstawowy"
              stats={[["attack", "Atak podstawowy"]]}
              edit={edit}
              className={s.attack}
            >
              {(quiet) => (
                <AttackValue
                  attack={attackText(stats.attack ?? "")}
                  boosts={boosts}
                  values={values}
                  quiet={quiet}
                  focusable={!edit}
                />
              )}
            </Figure>
          ) : null}
          {reactions.map(([stat, label]) => figure(stat, label, stats[stat]))}
        </div>
      ) : null}
      {characteristics.length ? (
        <div className={s.characteristics}>
          {characteristics.map((stat) =>
            figure(stat, stat, block.characteristics[stat], {
              title: CHARACTERISTIC_NAMES[stat],
            }),
          )}
        </div>
      ) : null}
      {block.abilities.length || onEditAbilities ? (
        <section
          className={cx(s.abilities, onEditAbilities && s.clickable)}
          aria-label="Cechy i zdolności"
        >
          {onEditAbilities ? (
            <PlainButton
              className={cx(s.stretched, s.abilitiesTitle)}
              aria-label="Zmień cechy i zdolności"
              onClick={onEditAbilities}
            >
              Cechy i zdolności
              <Pencil size={14} aria-hidden />
            </PlainButton>
          ) : (
            <b>Cechy i zdolności</b>
          )}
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
