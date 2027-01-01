import { FightPanel } from "@/campaign/components/FightPanel";
import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { pickedItems } from "@/components/abilities/pickedItems";
import { AttackTile } from "@/components/stats/AttackTile";

import { BattleCompanions } from "@/components/companions/BattleCompanions";
import { InventoryTile } from "@/components/equipment/InventoryTile";
import { CharacteristicsTile } from "@/components/stats/CharacteristicsTile";
import { DerivedStatsTile } from "@/components/stats/DerivedStatsTile";
import { MagicSkillStat } from "@/components/stats/MagicSkillStat";
import { OtherActionsTile } from "@/components/stats/OtherActionsTile";
import { SkillList } from "@/components/stats/SkillList";
import { WeaponsTile } from "@/components/weapons/WeaponsTile";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import {
  useDerivedCharacter,
  useLastingCharacter,
} from "@/store/useDerivedCharacter";
import { IconButton, Stack, Text, TextInput, UiTile } from "@/ui";
import { BookOpenText, WandSparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import classes from "./BattleTab.module.css";

const SKILL_GROUPS = [
  ["battle", "Bitewne"],
  ["basic", "Podstawowe"],
  ["advanced", "Zaawansowane"],
] as const;

export function BattleTab() {
  const character = useCharacterStore((state) => state.character);

  // Notes as they were when the search was typed: editing one must not drop its card mid-word.
  const [{ query: abilityQuery, notes: searchedNotes }, setAbilitySearch] =
    useState({ query: "", notes: new Map<string, string>() });
  const derived = useDerivedCharacter();
  const lasting = useLastingCharacter();

  const battleAbilityGroups = useMemo<AbilityListGroup[]>(() => {
    const own = buildAbilityItems(
      character.abilities.abilities,
      derived,
      lasting,
    );
    const resolved = [...own, ...pickedItems(character, own)];

    const favorite = resolved.filter((entry) => entry.ability.favorite);
    const others = resolved.filter((entry) => !entry.ability.favorite);
    const active = others.filter((entry) => !entry.ability.isPassive);
    const passive = others.filter((entry) => entry.ability.isPassive);

    return [
      { key: "favorite", label: "Ulubione", items: favorite },
      { key: "active", label: "Aktywne", items: active },
      { key: "passive", label: "Pasywne", items: passive },
    ];
  }, [character, derived, lasting]);

  const setAbilityQuery = (query: string) =>
    setAbilitySearch({
      query,
      notes: new Map(
        battleAbilityGroups.flatMap((group) =>
          group.items.map((item) => [item.key, item.ability.helperNote]),
        ),
      ),
    });

  const filteredBattleAbilityGroups = useMemo(() => {
    if (!abilityQuery.trim()) return battleAbilityGroups;
    return battleAbilityGroups.map((group) => ({
      ...group,
      items: fuzzySearch(group.items, abilityQuery, ({ key, ability }) => [
        ability.name,
        ability.description,
        searchedNotes.get(key),
      ]),
    }));
  }, [battleAbilityGroups, abilityQuery, searchedNotes]);

  return (
    <Stack gap="md">
      <FightPanel />
      <div className={classes.columns}>
        <Stack gap="md">
          <AttackTile />

          <WeaponsTile />

          <CharacteristicsTile />

          <DerivedStatsTile />

          <BattleCompanions />

          <InventoryTile />
        </Stack>

        <Stack gap="md">
          <UiTile
            className={classes.abilitiesTile}
            title="Zdolności"
            titleIcon={<WandSparkles size={18} />}
            collapsible={false}
            rightSection={
              <div className={classes.abilityTools}>
                <MagicSkillStat />
                <TextInput
                  className={classes.abilitySearch}
                  placeholder="Szukaj…"
                  aria-label="Szukaj zdolności"
                  autoComplete="one-time-code"
                  name="battle-ability-search"
                  value={abilityQuery}
                  onChange={(event) =>
                    setAbilityQuery(event.currentTarget.value)
                  }
                  rightSection={
                    abilityQuery ? (
                      <IconButton
                        tooltip="Wyczyść wyszukiwanie"
                        size="sm"
                        onClick={() => setAbilityQuery("")}
                      >
                        <X size={14} />
                      </IconButton>
                    ) : null
                  }
                />
              </div>
            }
          >
            <Stack gap="md">
              {battleAbilityGroups.some(({ items }) => items.length) ? (
                <div className={classes.abilitiesScroll}>
                  <AbilityList
                    groups={filteredBattleAbilityGroups}
                    mode="battle"
                  />
                </div>
              ) : (
                <Text size="sm" color="muted">
                  Nie masz jeszcze zdolności w tej postaci.
                </Text>
              )}
            </Stack>
          </UiTile>

          <UiTile
            title="Wszystkie umiejętności"
            titleIcon={<BookOpenText size={18} />}
            collapsible={false}
          >
            <Stack gap="md">
              {SKILL_GROUPS.map(([category, title]) => (
                <Stack key={category} gap="xs">
                  <Text className={classes.skillGroupTitle}>{title}</Text>
                  <SkillList category={category} showEffects />
                </Stack>
              ))}
            </Stack>
          </UiTile>

          <OtherActionsTile />
        </Stack>
      </div>
    </Stack>
  );
}
