/**
 * Why: show handbook formulas resolved for the selected character while browsing the wiki.
 * Use in: wiki text and stat values. Renders plain text unchanged when no created character is active.
 * Keep out: formula parsing (see `lib/charFormula`).
 */
import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { calculateClassBUM, calculateUM } from "@/lib/calculations";
import { ADVANCED_SHORTCUT_NAMES } from "@/lib/shortcutText";
import {
  getSkillBonusForRank,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTICS, isClassId } from "@/types/enums";
import { Fragment, type ReactNode, useMemo } from "react";
import { type FormulaValues, resolveFormulas } from "../lib/charFormula";
import s from "./Entry.module.css";

/** Character values for formulas, or null when no created character is selected. */
export function useFormulaValues(): FormulaValues | null {
  const character = useCharacterStore((st) => st.character);
  return useMemo(() => {
    if (!character.isCreated) return null;
    const get = useCharacterStore.getState().getCharacteristicTotal;
    const values: FormulaValues = {};
    for (const c of CHARACTERISTICS) values[c] = get(c);
    const skill = (name: string) => {
      const ref = getSkillReferenceByName(name);
      return ref
        ? getSkillBonusForRank(ref, getSkillRankByName(character.skills, name))
        : 0;
    };
    values.MBB = skill(ADVANCED_SHORTCUT_NAMES.MBB);
    values.MBS = skill(ADVANCED_SHORTCUT_NAMES.MBS);
    values.SM = skill(ADVANCED_SHORTCUT_NAMES.SM);
    if (isClassId(character.classId)) {
      const bum = calculateClassBUM(
        character.classId,
        values.SPT!,
        values.CHA!,
        values.STA!,
        values.INT!,
      );
      values.UM = calculateUM(
        bum,
        getSkillRankByName(character.skills, ADVANCED_SHORTCUT_NAMES.SM),
        character.abilities.bumBonusFromEquipment || 0,
      );
    }
    return values;
  }, [character]);
}

/**
 * Text with formulas replaced by the character's numbers (original in a tooltip).
 * `renderText` formats the untouched runs (dice highlight, links…).
 */
export function FormulaText({
  text,
  standalone,
  renderText = (t) => t,
}: {
  text: string;
  standalone?: boolean;
  renderText?: (t: string) => ReactNode;
}) {
  const values = useFormulaValues();
  if (!values) return <>{renderText(text)}</>;
  return (
    <>
      {resolveFormulas(text, values, standalone).map((seg, i) =>
        seg.type === "text" ? (
          <Fragment key={i}>{renderText(seg.text)}</Fragment>
        ) : (
          <BetterTooltip
            key={i}
            multiline
            label={
              <>
                <div>{seg.text}</div>
                {seg.parts.map((p) => (
                  <div key={p}>{p}</div>
                ))}
              </>
            }
          >
            <span className={s.formula}>{seg.result}</span>
          </BetterTooltip>
        ),
      )}
    </>
  );
}
