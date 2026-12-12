/**
 * Why: every number the rules compute from characteristics, skills and armour (defence, reactions, movement,
 * range) in one dense reference block. Nothing here is editable, so nothing here looks like a field: label,
 * value, hairline. Hover or tap a line for its formula with this character's numbers, and the rule.
 * Reactions add the combat bonuses that cover them (info tone, `domain/combat/combatChance`).
 * Use in: StatsTab, BattleTab. `DerivedStats` is the block for any character (PartySheetDialog).
 */
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import { NotCounted } from "@/components/shared/NotCounted";
import {
  characterArmor,
  characterCourage,
  characterJumps,
  characterMagicResistance,
  characterSpeed,
} from "@/domain/character/combatSummary";
import {
  type NotCountedNote,
  reactionChance,
} from "@/domain/combat/combatChance";
import { deriveCharacter } from "@/domain/engine/characterDerived";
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
  label: string;
  value: ReactNode;
  unit?: string;
  breakdown: StatBreakdown;
  hint?: string;
  /** A combat bonus is in the value (info tone). */
  combat?: boolean;
  notCounted?: readonly NotCountedNote[];
};

export function DerivedStats({ character }: { character: Character }) {
  const derived = deriveCharacter(character);
  const { characteristics, movement, skillRanks } = derived;
  const explained = statBreakdowns(character, derived);
  const athleticsRank = getSkillRankByKey(skillRanks, "skill:atletyka");
  const jumps = characterJumps(character);

  const groups: { title: string; icon: ReactNode; lines: StatLine[] }[] = [
    {
      title: "Obrona",
      icon: <Shield size={15} />,
      lines: [
        {
          label: "Pancerz",
          value: characterArmor(character),
          breakdown: explained.armor,
          hint: GAME_TOOLTIPS.pancerz,
        },
        {
          label: "Szybkość",
          value: characterSpeed(character),
          breakdown: explained.speed,
          hint: GAME_TOOLTIPS.szybkosc,
        },
        {
          label: "Odwaga",
          value: characterCourage(character),
          breakdown: explained.courage,
          hint: GAME_TOOLTIPS.odwaga,
        },
        {
          label: "Odporność na Magię",
          value: characterMagicResistance(character),
          breakdown: explained.magicResistance,
          hint: GAME_TOOLTIPS.odpornoscNaMagie,
        },
      ],
    },
    {
      title: "Reakcje",
      icon: <Zap size={15} />,
      lines: (
        [
          ["Parada", "skill:parada", "parry"],
          ["Unik", "skill:unik", "dodge"],
          ["Koncentracja", "skill:koncentracja", "focus"],
          ["Wytrzymałość", "skill:wytrzymalosc", "endurance"],
        ] as const
      ).map(([label, key, stat]) => {
        const chance = reactionChance(derived, key);
        return {
          label,
          value: chance.chances[0] ?? 0,
          unit: "%",
          breakdown: explained[stat],
          hint: GAME_TOOLTIPS[key],
          combat: chance.bonuses.length > 0,
          notCounted: chance.notCounted,
        };
      }),
    },
    {
      title: "Ruch",
      icon: <Footprints size={15} />,
      lines: [
        {
          label: "Ruch",
          value: movement.movement,
          unit: "j",
          breakdown: explained.movement,
          hint: GAME_TOOLTIPS.ruch,
        },
        {
          label: "Szarża",
          value: movement.charge,
          unit: "j",
          breakdown: explained.charge,
          hint: GAME_TOOLTIPS.szarza,
        },
        {
          label: "Bieg",
          value: movement.run,
          unit: "j",
          breakdown: explained.run,
          hint: GAME_TOOLTIPS.bieg,
        },
        {
          label: "Skok w dal",
          value: jumps.long,
          unit: "j",
          breakdown: explained.longJump,
          hint: "Z rozbiegiem co najmniej 3 j.; bez niego połowa, w dół.",
        },
        {
          label: "Skok wzwyż",
          value: jumps.high,
          unit: "j",
          breakdown: explained.highJump,
          hint: "Z rozpędem co najmniej 2 j.; bez niego połowa, w dół.",
        },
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
                  key={line.label}
                  content={
                    <FormulaBreakdown
                      segment={line.breakdown}
                      note={line.hint}
                    />
                  }
                >
                  {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard */}
                  <div className={s.line} tabIndex={0}>
                    <dt>{line.label}</dt>
                    <dd data-combat={line.combat || undefined}>
                      {line.value}
                      {line.unit ? <small>{line.unit}</small> : null}
                      {line.notCounted?.length ? (
                        <NotCounted notes={line.notCounted} />
                      ) : null}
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
  return (
    <UiTile
      title="Obrona i ruch"
      titleIcon={<Swords size={18} />}
      collapsible={false}
    >
      <DerivedStats character={character} />
    </UiTile>
  );
}
