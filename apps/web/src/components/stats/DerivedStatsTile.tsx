/**
 * Why: every number the rules compute from characteristics, skills and armour (defence, reactions, movement,
 * range) in one dense reference block. Nothing here is editable, so nothing here looks like a field: label,
 * value, hairline. Hover or tap a line for its formula with this character's numbers, and the rule.
 * Use in: StatsTab, BattleTab. `DerivedStats` is the block for any character (PartySheetDialog).
 */
import { useOwnCampaign } from "@/campaign/ownCampaign";
import { statusView } from "@/campaign/statusEffects";
import { riddenMount } from "@/components/companions/useCompanions";
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import { OtherwiseLines, OtherwiseMark } from "@/components/shared/Otherwise";
import {
  characterArmor,
  characterCourage,
  characterSpeed,
} from "@/domain/character/combatSummary";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { boostTerms } from "@/domain/companions/companionModifications";
import { statNumber } from "@/domain/companions/companionStats";
import {
  type CharacterDerived,
  deriveCharacter,
  deriveLasting,
} from "@/domain/engine/characterDerived";
import type { Breakdown } from "@/domain/engine/derive";
import { type Otherwise, otherwise } from "@/domain/engine/situational";
import { calculateShotRange, calculateThrowRange } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { type StatBreakdown, statBreakdowns } from "@/lib/statBreakdowns";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import { Tooltip, UiTile } from "@/ui";
import { Crosshair, Footprints, Shield, Swords, Zap } from "lucide-react";
import type { ReactNode } from "react";
import s from "./DerivedStatsTile.module.css";

type StatLine = {
  /** A temporary bonus counts in it now. */
  modified?: boolean;
  id?: string;
  label: string;
  value: ReactNode;
  unit?: string;
  breakdown: StatBreakdown;
  hint?: string;
  /** What it is "w locie", "w ukryciu"…, when a rule says so. */
  otherwise?: Otherwise[];
};

export function DerivedStats({ character }: { character: Character }) {
  const derived = deriveCharacter(character);
  const lasting = deriveLasting(character);
  const changed = (read: (sheet: CharacterDerived) => number) =>
    read(derived) !== read(lasting);
  /** The same stat in the situations that change it. */
  const inSituations = (
    read: (sheet: CharacterDerived) => Breakdown | undefined,
    shown: number,
    unit = "",
  ) => otherwise(derived, read, shown, unit);
  const { characteristics, movement, skillRanks } = derived;
  const explained = statBreakdowns(character, derived);
  const athleticsRank = getSkillRankByKey(skillRanks, "skill:atletyka");

  const ridden = riddenMount(character);
  /** On a mount its movement counts, not the rider's (handbook p. 497). */
  const movementLine = (
    label: string,
    stat: "move" | "charge" | "run",
    own: number,
    breakdown: StatBreakdown,
    hint: string,
  ): StatLine => {
    if (!ridden)
      return {
        label,
        modified: changed(
          (sheet) => sheet.movement[stat === "move" ? "movement" : stat],
        ),
        value: own,
        unit: "j",
        breakdown,
        hint,
        // In water a character moves at another speed ("Pływanie"), so only the bonus is certain.
        otherwise: otherwise(
          derived,
          (sheet) => sheet.movement.bonus[stat === "move" ? "movement" : stat],
          own,
          " j.",
          ["water"],
        ),
      };
    // Written by hand it may be "7 j." or a formula, and a bone mount's is relative to the living one.
    const written = ridden.view.block.stats[stat];
    const value = statNumber(written, formulaValuesOf(character));
    const boost = ridden.view.boosts[stat];
    const base = boost?.set === undefined ? (boost?.base ?? written) : "";
    return {
      label,
      value: value ?? "–",
      unit: value === null ? undefined : "j",
      breakdown: {
        type: "formula",
        text: "Zasięg ruchu wierzchowca",
        result: String(value ?? "–"),
        terms: [
          {
            kind: "raw",
            sign: 1,
            text:
              base && base !== String(value)
                ? `${ridden.view.name}: ${base}`
                : ridden.view.name,
          },
          ...(boost ? boostTerms(boost) : []),
        ],
      },
      hint: `${hint}\nPieszo: ${own} j.`,
    };
  };

  const groups: { title: string; icon: ReactNode; lines: StatLine[] }[] = [
    {
      title: "Obrona",
      icon: <Shield size={15} />,
      lines: [
        {
          label: "Pancerz",
          modified: changed((sheet) => sheet.armorBonus.total),
          value: characterArmor(character),
          otherwise: inSituations(
            (sheet) => sheet.armorBonus,
            characterArmor(character),
          ),
          breakdown: explained.armor,
          hint: GAME_TOOLTIPS.pancerz,
        },
        ...explained.blocks.map(({ id, name, breakdown }) => ({
          id,
          label:
            explained.blocks.length === 1
              ? "Blok"
              : `Blok · ${name || "Tarcza"}`,
          modified: changed(({ derivedStats: { blockChance } }) =>
            (blockChance.own ?? []).reduce(
              (sum, { amount }) => sum + amount,
              blockChance.bonus.total,
            ),
          ),
          value: breakdown.result,
          unit: "%",
          otherwise: inSituations(
            (sheet) => sheet.derivedStats.blockChance.bonus,
            Number.parseFloat(breakdown.result),
            "%",
          ),
          breakdown,
        })),
        {
          label: "Odporność na magię",
          modified: changed((sheet) => sheet.resistanceBonus.total),
          value:
            character.combatStats.resistance + derived.resistanceBonus.total,
          otherwise: inSituations(
            (sheet) => sheet.resistanceBonus,
            character.combatStats.resistance + derived.resistanceBonus.total,
          ),
          breakdown: explained.resistance,
        },
        {
          label: "Szybkość",
          modified: changed((sheet) => sheet.speed.total),
          value: characterSpeed(character),
          otherwise: inSituations(
            (sheet) => sheet.speed,
            characterSpeed(character),
          ),
          breakdown: explained.speed,
          hint: GAME_TOOLTIPS.szybkosc,
        },
        {
          label: "Odwaga",
          value: characterCourage(character),
          otherwise: inSituations(
            (sheet) => sheet.derivedStats.courage.bonus,
            characterCourage(character),
          ),
          breakdown: explained.courage,
          hint: GAME_TOOLTIPS.odwaga,
        },
      ],
    },
    {
      title: "Reakcje",
      icon: <Zap size={15} />,
      lines: [
        {
          label: "Na turę",
          value: explained.reactions.result,
          otherwise: inSituations(
            (sheet) => sheet.derivedStats.reactions.bonus,
            Number(explained.reactions.result),
          ),
          breakdown: explained.reactions,
          modified: changed(
            (sheet) => sheet.derivedStats.reactions.bonus.total,
          ),
        },
        ...(
          [
            ["Parada", "skill:parada", "parry"],
            ["Unik", "skill:unik", "dodge"],
            ["Koncentracja", "skill:koncentracja", "focus"],
            ["Wytrzymałość", "skill:wytrzymalosc", "endurance"],
          ] as const
        ).map(([label, key, stat]) => ({
          label,
          modified: changed((sheet) => sheet.skills[key]?.chances[0] ?? 0),
          value: derived.skills[key]?.chances[0] ?? 0,
          otherwise: inSituations(
            (sheet) => sheet.skills[key]?.chanceBonus,
            derived.skills[key]?.chances[0] ?? 0,
            "%",
          ),
          unit: "%",
          breakdown: explained[stat],
          hint: GAME_TOOLTIPS[key],
        })),
      ],
    },
    {
      title: ridden ? "Ruch w siodle" : "Ruch",
      icon: <Footprints size={15} />,
      lines: [
        movementLine(
          "Ruch",
          "move",
          movement.movement,
          explained.movement,
          GAME_TOOLTIPS.ruch,
        ),
        movementLine(
          "Szarża",
          "charge",
          movement.charge,
          explained.charge,
          GAME_TOOLTIPS.szarza,
        ),
        movementLine(
          "Bieg",
          "run",
          movement.run,
          explained.run,
          GAME_TOOLTIPS.bieg,
        ),
      ],
    },
    {
      title: "Zasięg",
      icon: <Crosshair size={15} />,
      lines: [
        {
          label: "Strzał",
          value: calculateShotRange(characteristics.PER.total),
          unit: "j",
          breakdown: explained.shotRange,
          hint: GAME_TOOLTIPS.zasiegStrzalu,
        },
        {
          label: "Rzut",
          value: calculateThrowRange(characteristics.STR.total, athleticsRank),
          unit: "j",
          breakdown: explained.throwRange,
          hint: GAME_TOOLTIPS.zasiegRzutu,
        },
      ],
    },
  ];

  return (
    <div className={s.tile}>
      <div className={s.groups}>
        {groups.map((group) => (
          <section key={group.title} className={s.group}>
            <h4 className={s.heading}>
              {group.icon}
              {group.title}
            </h4>
            <dl className={s.lines}>
              {group.lines.map((line) => (
                <Tooltip
                  key={line.id ?? line.label}
                  content={
                    <>
                      <FormulaBreakdown
                        segment={line.breakdown}
                        note={line.hint}
                      />
                      <OtherwiseLines lines={line.otherwise} />
                    </>
                  }
                >
                  {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard */}
                  <div className={s.line} tabIndex={0}>
                    <dt>{line.label}</dt>
                    <dd data-modified={line.modified || undefined}>
                      {line.value}
                      {line.unit ? <small>{line.unit}</small> : null}
                      <OtherwiseMark lines={line.otherwise} />
                    </dd>
                  </div>
                </Tooltip>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}

export function DerivedStatsTile() {
  const character = useCharacterStore((state) => state.character);
  const own = useOwnCampaign();
  return (
    <UiTile
      title="Obrona i ruch"
      titleIcon={<Swords size={18} />}
      collapsible={false}
    >
      <DerivedStats character={statusView(character, own?.me.statuses)} />
    </UiTile>
  );
}
