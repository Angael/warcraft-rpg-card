import { CLASS_NAME } from "@/data/classes";
import {
  CLASS_BUM_FORMULA_BY_CLASS,
  calculateClassBUM,
  calculateUM,
} from "@/lib/calculations";
import {
  ADVANCED_SHORTCUT_NAMES,
  type ShortcutToken,
  isAdvancedShortcutToken,
  splitShortcutText,
} from "@/lib/shortcutText";
import {
  getSkillBonusForRank,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { Text, Tooltip } from "@mantine/core";
import { memo } from "react";

interface ShortcutAwareTextProps {
  text: string;
}

export const ShortcutAwareText = memo(function ShortcutAwareText({
  text,
}: ShortcutAwareTextProps) {
  const tooltipEvents = { hover: true, focus: true, touch: true } as const;
  const skills = useCharacterStore((state) => state.character.skills);
  const classId = useCharacterStore((state) => state.character.classId);
  const bumBonusFromEquipment = useCharacterStore(
    (state) => state.character.abilities.bumBonusFromEquipment,
  );
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const getUMValue = (): number => {
    const characterClass = CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? "";
    const knownClassName = (
      Object.keys(CLASS_BUM_FORMULA_BY_CLASS) as Array<
        keyof typeof CLASS_BUM_FORMULA_BY_CLASS
      >
    ).find((cn) => cn === characterClass);
    if (!knownClassName) return 0;
    const spt = getCharacteristicTotal("SPT");
    const cha = getCharacteristicTotal("CHA");
    const sta = getCharacteristicTotal("STA");
    const intValue = getCharacteristicTotal("INT");
    const baseBUM = calculateClassBUM(knownClassName, spt, cha, sta, intValue);
    const smRank = getSkillRankByName(skills, "Sztuka Magiczna (SM)");
    return calculateUM(baseBUM, smRank, bumBonusFromEquipment || 0);
  };

  const getTokenDetails = (
    token: ShortcutToken,
  ): { label: string; value: number; color: string } => {
    if (token === "UM") {
      return {
        label: ADVANCED_SHORTCUT_NAMES.UM,
        value: getUMValue(),
        color: "blue.7",
      };
    }

    if (isAdvancedShortcutToken(token)) {
      const skillName = ADVANCED_SHORTCUT_NAMES[token];
      const rank = getSkillRankByName(skills, skillName);
      const reference = getSkillReferenceByName(skillName);
      return {
        label: skillName,
        value: reference ? getSkillBonusForRank(reference, rank) : 0,
        color: "grape.7",
      };
    }

    const characteristic = token as Characteristic;
    return {
      label: CHARACTERISTIC_NAMES[characteristic],
      value: getCharacteristicTotal(characteristic),
      color: "blue.7",
    };
  };

  return splitShortcutText(text).map((segment, index) => {
    if (segment.type === "text") {
      return <span key={`text-${index}`}>{segment.value}</span>;
    }

    if (segment.type === "fraction-shortcut") {
      const details = getTokenDetails(segment.token);
      const denominator = segment.denominator;
      const isInvalidFraction = denominator === 0;
      const rawValue = isInvalidFraction
        ? 0
        : (segment.numerator / denominator) * details.value;
      const floored = Math.floor(rawValue);
      return (
        <Tooltip
          key={`fraction-${segment.token}-${index}`}
          label={
            isInvalidFraction
              ? "Nieprawidłowy ułamek (dzielenie przez 0)"
              : `(${segment.numerator}/${segment.denominator}) × ${details.label} (${details.value}) = ${floored}`
          }
          withArrow
          events={tooltipEvents}
        >
          <Text
            span
            fw={700}
            c={details.color}
            style={{ textDecoration: "underline", cursor: "help" }}
          >
            {segment.value}
          </Text>
        </Tooltip>
      );
    }

    const token = segment.value;
    const details = getTokenDetails(token);
    if (token === "UM") {
      return (
        <Tooltip
          key={`${token}-${index}`}
          label={`${details.label}: ${details.value.toFixed(1)}%`}
          withArrow
          events={tooltipEvents}
        >
          <Text
            span
            fw={700}
            c={details.color}
            style={{ textDecoration: "underline", cursor: "help" }}
          >
            {token}
          </Text>
        </Tooltip>
      );
    }
    if (isAdvancedShortcutToken(token)) {
      const skillName = ADVANCED_SHORTCUT_NAMES[token];
      const reference = getSkillReferenceByName(skillName);
      const rank = getSkillRankByName(skills, skillName);
      const bonus = reference ? getSkillBonusForRank(reference, rank) : 0;
      return (
        <Tooltip
          key={`${token}-${index}`}
          label={`${skillName}: ranga ${rank}, bonus ${bonus}`}
          withArrow
          events={tooltipEvents}
        >
          <Text
            span
            fw={700}
            c={details.color}
            style={{ textDecoration: "underline", cursor: "help" }}
          >
            {token}
          </Text>
        </Tooltip>
      );
    }

    const characteristic = token as Characteristic;
    return (
      <Tooltip
        key={`${characteristic}-${index}`}
        label={`${details.label}: ${details.value}`}
        withArrow
        events={tooltipEvents}
      >
        <Text
          span
          fw={700}
          c={details.color}
          style={{ textDecoration: "underline", cursor: "help" }}
        >
          {characteristic}
        </Text>
      </Tooltip>
    );
  });
});
