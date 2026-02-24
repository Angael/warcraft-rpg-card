import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { calculateShotRange, calculateThrowRange } from "@/lib/calculations";
import { getSkillRankByName } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { Button, Group, ScrollArea, Stack, Text } from "@mantine/core";
import { useMemo, useState } from "react";
import classes from "./WeaponLoadoutPanel.module.css";

interface WeaponLoadoutPanelProps {
  scrollAreaHeight?: number;
}

export function WeaponLoadoutPanel({
  scrollAreaHeight,
}: WeaponLoadoutPanelProps) {
  const weapons = useCharacterStore((state) => state.character.weapons);
  const skills = useCharacterStore((state) => state.character.skills);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const [activeWeaponIndex, setActiveWeaponIndex] = useState(0);

  const ws = getCharacteristicTotal("WS");
  const bs = getCharacteristicTotal("BS");
  const str = getCharacteristicTotal("STR");
  const per = getCharacteristicTotal("PER");

  const mbbRank = getSkillRankByName(skills, "Mistrzostwo Broni Białej (MBB)");
  const mbsRank = getSkillRankByName(
    skills,
    "Mistrzostwo Broni Strzeleckiej (MBS)",
  );

  const weapon = weapons[activeWeaponIndex] ?? null;

  const activeWeaponStats = useMemo(() => {
    if (!weapon) {
      return {
        name: "Brak broni",
        chance: "0%",
        rangeLabel: "-",
        damage: "Dodaj broń, aby zobaczyć szybkie statystyki.",
        details: "Brak danych",
      };
    }

    const baseChance =
      weapon.type === "melee"
        ? ws + mbbRank * 10
        : weapon.type === "ranged" || weapon.type === "thrown"
          ? bs + mbsRank * 10
          : 0;

    const chance = `${Math.floor(baseChance + weapon.hitModifier)}%`;

    const rangeLabel =
      weapon.type === "ranged"
        ? `${calculateShotRange(per).toFixed(1)} j`
        : weapon.type === "thrown"
          ? `${calculateThrowRange(str).toFixed(1)} j`
          : "Wręcz";

    const details =
      weapon.type === "melee"
        ? "Broń wręcz"
        : weapon.type === "ranged"
          ? "Broń dystansowa"
          : weapon.type === "thrown"
            ? "Broń rzucana"
            : "Broń specjalna";

    return {
      name: weapon.name.trim() || "Nienazwana broń",
      chance,
      rangeLabel,
      damage: weapon.damage.trim() || "Brak wpisanych obrażeń",
      details,
    };
  }, [weapon, ws, bs, mbbRank, mbsRank, per, str]);

  if (weapons.length === 0) {
    return (
      <Text size="sm" c="dimmed">
        Nie masz dodanej broni. Dodaj ją poniżej, aby odblokować szybki podgląd
        uzbrojenia.
      </Text>
    );
  }

  const selector = (
    <Group gap="xs" wrap="nowrap" className={classes.selectorRow}>
      {weapons.map((entry, index) => (
        <Button
          key={`${entry.name}-${index}`}
          size="compact-sm"
          variant={index === activeWeaponIndex ? "filled" : "light"}
          color={index === activeWeaponIndex ? "orange" : "gray"}
          onClick={() => setActiveWeaponIndex(index)}
        >
          {entry.name.trim() || `Broń ${index + 1}`}
        </Button>
      ))}
    </Group>
  );

  return (
    <Stack gap="sm">
      {scrollAreaHeight ? (
        <ScrollArea h={scrollAreaHeight} type="always" offsetScrollbars>
          {selector}
        </ScrollArea>
      ) : (
        selector
      )}

      <div className={classes.weaponFocus}>
        <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
          Wybrana broń
        </Text>
        <Text fw={900} size="xl" lh={1.1}>
          {activeWeaponStats.name}
        </Text>
        <Text size="sm" c="dimmed">
          {activeWeaponStats.details}
        </Text>

        <div className={classes.metrics}>
          <div>
            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
              Trafienie
            </Text>
            <Text fw={700}>{activeWeaponStats.chance}</Text>
          </div>
          <div>
            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
              Zasięg
            </Text>
            <Text fw={700}>{activeWeaponStats.rangeLabel}</Text>
          </div>
        </div>

        <Text size="sm" c="gray.8" style={{ whiteSpace: "pre-wrap" }}>
          Obrażenia: <ShortcutAwareText text={activeWeaponStats.damage} />
        </Text>
      </div>
    </Stack>
  );
}
