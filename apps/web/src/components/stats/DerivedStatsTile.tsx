/**
 * Why: every number the rules compute from characteristics, skills and armour (defence, reactions, movement,
 * range) in one dense reference block. Nothing here is editable, so nothing here looks like a field: label,
 * value, hairline. Hover or tap a label for its rule.
 * Use in: StatsTab, BattleTab.
 */
import {
  calculateCourage,
  calculateShotRange,
  calculateThrowRange,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Text, Tooltip, UiTile } from "@/ui";
import { Crosshair, Footprints, Shield, Swords, Zap } from "lucide-react";
import type { ReactNode } from "react";
import s from "./DerivedStatsTile.module.css";

type StatLine = {
  label: string;
  value: ReactNode;
  unit?: string;
  hint: string;
};

export function DerivedStatsTile() {
  const level = useCharacterStore((state) => state.character.experience.level);
  const getTotalArmor = useCharacterStore((state) => state.getTotalArmor);
  const getSpeed = useCharacterStore((state) => state.getSpeed);
  const getSkillChance = useCharacterStore((state) => state.getSkillChance);
  // Subscribes to every character change; the getters above read the same snapshot.
  const { characteristics, movement, skillRanks } = useDerivedCharacter();
  const athleticsRank = getSkillRankByKey(skillRanks, "skill:atletyka");

  const groups: { title: string; icon: ReactNode; lines: StatLine[] }[] = [
    {
      title: "Obrona",
      icon: <Shield size={15} />,
      lines: [
        {
          label: "Pancerz",
          value: getTotalArmor(),
          hint: GAME_TOOLTIPS.pancerz,
        },
        {
          label: "Szybkość",
          value: Math.floor(getSpeed()),
          hint: GAME_TOOLTIPS.szybkosc,
        },
        {
          label: "Odwaga",
          value: Math.floor(calculateCourage(level, characteristics.SPT.total)),
          hint: GAME_TOOLTIPS.odwagaRownanie,
        },
      ],
    },
    {
      title: "Reakcje",
      icon: <Zap size={15} />,
      lines: (
        [
          ["Parada", "skill:parada"],
          ["Unik", "skill:unik"],
          ["Koncentracja", "skill:koncentracja"],
          ["Wytrzymałość", "skill:wytrzymalosc"],
        ] as const
      ).map(([label, key]) => ({
        label,
        value: Math.floor(getSkillChance(key)),
        unit: "%",
        hint: GAME_TOOLTIPS[key],
      })),
    },
    {
      title: "Ruch",
      icon: <Footprints size={15} />,
      lines: [
        {
          label: "Ruch",
          value: movement.movement.toFixed(1),
          unit: "j",
          hint: GAME_TOOLTIPS.ruch,
        },
        {
          label: "Szarża",
          value: movement.charge.toFixed(1),
          unit: "j",
          hint: GAME_TOOLTIPS.szarza,
        },
        {
          label: "Bieg",
          value: movement.run.toFixed(1),
          unit: "j",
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
          value: calculateShotRange(characteristics.PER.total).toFixed(1),
          unit: "j",
          hint: GAME_TOOLTIPS.zasiegStrzalu,
        },
        {
          label: "Rzut",
          value: calculateThrowRange(
            characteristics.STR.total,
            athleticsRank,
          ).toFixed(1),
          unit: "j",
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
                <div key={line.label} className={s.line}>
                  <dt>
                    <Tooltip label={line.hint} width={420}>
                      <Text as="span" tabIndex={0} className={s.label}>
                        {line.label}
                      </Text>
                    </Tooltip>
                  </dt>
                  <dd>
                    {line.value}
                    {line.unit ? <small>{line.unit}</small> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </UiTile>
  );
}
