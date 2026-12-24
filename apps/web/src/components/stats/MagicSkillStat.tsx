/**
 * Why: Umiejętności Magiczne (UM), the number most spells are rolled against, as one line to read: name, what it
 * is made of, percentage. Like a characteristic or a skill on the stats tab, clicking it opens how it adds up,
 * with the one part the player sets by hand (the bonus from equipment).
 * Use in: AbilitiesTab, BattleTab.
 * Keep out: the UM maths (lib/calculations).
 */
import { sourceLabel } from "@/domain/engine/characterDerived";
import {
  CLASS_BUM_FORMULA_BY_CLASS_ID,
  calculateClassBUM,
  calculateUM,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { isClassId } from "@/types/enums";
import { IconMark, NumberStepper, PlainButton, Popover, Text } from "@/ui";
import { ChevronDown, WandSparkles } from "lucide-react";
import s from "./MagicSkillStat.module.css";
import ed from "./statEditor.module.css";

export function MagicSkillStat() {
  const classId = useCharacterStore((state) => state.character.classId);
  const equipment = useCharacterStore(
    (state) => state.character.abilities.bumBonusFromEquipment || 0,
  );
  const setEquipment = useCharacterStore(
    (state) => state.updateBumBonusFromEquipment,
  );
  const { characteristics, skillRanks, derivedStats, modifierLabels } =
    useDerivedCharacter();
  const bonus = derivedStats.magicSkills.bonus;

  const knownClassId = isClassId(classId) ? classId : null;
  const base = knownClassId
    ? calculateClassBUM(
        knownClassId,
        characteristics.SPT.total,
        characteristics.CHA.total,
        characteristics.STA.total,
        characteristics.INT.total,
      )
    : 0;
  const rank = getSkillRankByKey(skillRanks, "skill:sztuka_magiczna");
  const total = calculateUM(base, rank, equipment) + bonus.total;

  return (
    <Popover
      width={340}
      placement="bottom-end"
      title="Umiejętności Magiczne"
      aside={<span className={ed.headTotal}>{total}%</span>}
      trigger={
        <PlainButton
          className={s.stat}
          aria-label={`Umiejętności Magiczne: ${total}%`}
        >
          <IconMark tone="accent">
            <WandSparkles size={18} />
          </IconMark>
          <span className={s.main}>
            <span className={s.name}>Umiejętności Magiczne</span>
            <span className={s.parts}>
              <span>Baza {base}</span>
              {rank > 0 ? <span> + Sztuka Magiczna {rank * 10}</span> : null}
              {bonus.total ? <span> + zdolności {bonus.total}</span> : null}
              {equipment > 0 ? <span> + ekwipunek {equipment}</span> : null}
            </span>
          </span>
          <span className={s.total}>{total}%</span>
          <ChevronDown size={16} className={s.chevron} aria-hidden />
        </PlainButton>
      }
    >
      <div className={ed.editor}>
        <div className={ed.line}>
          <span>
            Baza (BUM)
            <small>
              {knownClassId
                ? CLASS_BUM_FORMULA_BY_CLASS_ID[knownClassId]
                : "Brak wzoru dla tej klasy"}
            </small>
          </span>
          <b className={ed.fixed}>{base}</b>
        </div>
        <div className={ed.line}>
          <span>
            Sztuka Magiczna
            <small>Ranga {rank} × 10</small>
          </span>
          <b className={ed.fixed}>+{rank * 10}</b>
        </div>
        {bonus.parts.map(({ sourceId, amount }) => (
          <div key={sourceId} className={ed.line}>
            <span>{sourceLabel(sourceId, modifierLabels)}</span>
            <b className={ed.fixed}>+{amount}</b>
          </div>
        ))}
        <div className={ed.line}>
          <span>Ekwipunek</span>
          <NumberStepper
            label="Bonus UM z ekwipunku"
            min={0}
            value={equipment}
            onChange={setEquipment}
          />
        </div>
        <Text size="xs" color="muted" className={ed.rule}>
          {GAME_TOOLTIPS.um}
        </Text>
      </div>
    </Popover>
  );
}
