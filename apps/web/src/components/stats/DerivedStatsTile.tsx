/**
 * Why: every number the rules compute from characteristics, skills and armour (defence, reactions, movement,
 * range) in one dense reference block. Nothing here is editable, so nothing here looks like a field: label,
 * value, hairline. Hover or tap a line for its formula with this character's numbers, and the rule.
 * Use in: StatsTab, BattleTab.
 */
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import {
  calculateCourage,
  calculateShotRange,
  calculateThrowRange,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { type StatBreakdown, statBreakdowns } from "@/lib/statBreakdowns";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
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
};

export function DerivedStatsTile() {
  const character = useCharacterStore((state) => state.character);
  const getTotalArmor = useCharacterStore((state) => state.getTotalArmor);
  const getSpeed = useCharacterStore((state) => state.getSpeed);
  const getSkillChance = useCharacterStore((state) => state.getSkillChance);
  // Subscribes to every character change; the getters above read the same snapshot.
  const derived = useDerivedCharacter();
  const { characteristics, movement, skillRanks } = derived;
  const explained = statBreakdowns(character, derived);
  const athleticsRank = getSkillRankByKey(skillRanks, "skill:atletyka");

  const groups: { title: string; icon: ReactNode; lines: StatLine[] }[] = [
    {
      title: "Obrona",
      icon: <Shield size={15} />,
      lines: [
        {
          label: "Pancerz",
          value: getTotalArmor(),
          breakdown: explained.armor,
          hint: GAME_TOOLTIPS.pancerz,
        },
        {
          label: "Odporność na magię",
          value:
            character.combatStats.resistance + derived.resistanceBonus.total,
          breakdown: explained.resistance,
        },
        {
          label: "Szybkość",
          value: getSpeed(),
          breakdown: explained.speed,
          hint: GAME_TOOLTIPS.szybkosc,
        },
        {
          label: "Odwaga",
          value: calculateCourage(
            character.experience.level,
            characteristics.SPT.total,
          ),
          breakdown: explained.courage,
          hint: GAME_TOOLTIPS.odwaga,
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
      ).map(([label, key, stat]) => ({
        label,
        value: getSkillChance(key),
        unit: "%",
        breakdown: explained[stat],
        hint: GAME_TOOLTIPS[key],
      })),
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
    <UiTile
      title="Obrona i ruch"
      titleIcon={<Swords size={18} />}
      collapsible={false}
      className={s.tile}
    >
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
                    <dd>
                      {line.value}
                      {line.unit ? <small>{line.unit}</small> : null}
                    </dd>
                  </div>
                </Tooltip>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </UiTile>
  );
}
