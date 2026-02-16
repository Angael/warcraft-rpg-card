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

interface ShortcutAwareTextProps {
  text: string;
}

export function ShortcutAwareText({ text }: ShortcutAwareTextProps) {
  const tooltipEvents = { hover: true, focus: true, touch: true } as const;
  const skills = useCharacterStore((state) => state.character.skills);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const getTokenDetails = (
    token: ShortcutToken,
  ): { label: string; value: number; color: string } => {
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
}
