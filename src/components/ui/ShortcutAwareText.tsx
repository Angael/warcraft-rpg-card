import {
  ADVANCED_SHORTCUT_NAMES,
  isAdvancedShortcutToken,
  splitShortcutText,
} from "@/lib/shortcutText";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { Text, Tooltip } from "@mantine/core";

interface ShortcutAwareTextProps {
  text: string;
}

export function ShortcutAwareText({ text }: ShortcutAwareTextProps) {
  const skills = useCharacterStore((state) => state.character.skills);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  return splitShortcutText(text).map((segment, index) => {
    if (segment.type === "text") {
      return <span key={`text-${index}`}>{segment.value}</span>;
    }

    const token = segment.value;
    if (isAdvancedShortcutToken(token)) {
      const skillName = ADVANCED_SHORTCUT_NAMES[token];
      const skill = skills.find((entry) => entry.name === skillName);
      const rank = skill?.rank ?? 0;
      const bonus = skill?.bonus ?? 0;
      return (
        <Tooltip
          key={`${token}-${index}`}
          label={`${skillName}: ranga ${rank}, bonus ${bonus}`}
          withArrow
        >
          <Text
            span
            fw={700}
            c="grape.7"
            style={{ textDecoration: "underline", cursor: "help" }}
          >
            {token}
          </Text>
        </Tooltip>
      );
    }

    const characteristic = token as Characteristic;
    const total = getCharacteristicTotal(characteristic);
    return (
      <Tooltip
        key={`${characteristic}-${index}`}
        label={`${CHARACTERISTIC_NAMES[characteristic]}: ${total}`}
        withArrow
      >
        <Text
          span
          fw={700}
          c="blue.7"
          style={{ textDecoration: "underline", cursor: "help" }}
        >
          {characteristic}
        </Text>
      </Tooltip>
    );
  });
}
