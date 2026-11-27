import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import { AttackTile } from "@/components/stats/AttackTile";
import { DefenseReactionsTile } from "@/components/stats/DefenseReactionsTile";
import { MovementStatsTile } from "@/components/stats/MovementStatsTile";
import { OtherActionsTile } from "@/components/stats/OtherActionsTile";
import { WeaponLoadoutPanel } from "@/components/weapons/WeaponLoadoutPanel";
import { resolveAbility } from "@/lib/abilityCatalog";
import { calculateSkillChance } from "@/lib/calculations";
import {
  SKILL_REFERENCES,
  clampSkillRank,
  getSkillBonusForRank,
  getSkillRankByKey,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTICS } from "@/types/enums";
import { Group, IconButton, Stack, Text, UiTile } from "@/ui";
import { Grid, ScrollArea, TextInput, Textarea } from "@mantine/core";
import {
  Backpack,
  BookOpenText,
  Target,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { MagicSkillsPanel } from "../MagicSkillsPanel";
import classes from "./BattleTab.module.css";

export function BattleTab() {
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const skillRankGrantsByKey = useCharacterStore(
    (state) => state.character.grantLedger.skillRankGrantsByKey,
  );
  const skillChanceBonusesByKey = useCharacterStore(
    (state) => state.character.skillChanceBonusesByKey,
  );
  const skills = useCharacterStore((state) => state.character.skills);
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );

  const [abilityQuery, setAbilityQuery] = useState("");

  const battleAbilityGroups = useMemo<AbilityListGroup[]>(() => {
    const resolved = character.abilities.abilities.map((ability, index) => ({
      key: `${ability.abilityId ?? `battle-${index}`}-${index}`,
      index,
      ability: resolveAbility(ability),
    }));

    const active = resolved.filter((entry) => !entry.ability.isPassive);
    const passive = resolved.filter((entry) => entry.ability.isPassive);

    return [
      { key: "active", label: "Aktywne", items: active },
      { key: "passive", label: "Pasywne", items: passive },
    ];
  }, [character.abilities.abilities]);

  const filteredBattleAbilityGroups = useMemo(() => {
    const needle = abilityQuery.trim().toLowerCase();
    if (!needle) return battleAbilityGroups;
    return battleAbilityGroups.map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const name = item.ability.name.toLowerCase();
        const description = item.ability.description.toLowerCase();
        const helperNote = item.ability.helperNote?.toLowerCase() ?? "";
        return (
          name.includes(needle) ||
          description.includes(needle) ||
          helperNote.includes(needle)
        );
      }),
    }));
  }, [battleAbilityGroups, abilityQuery]);

  const getGrantedRank = useCallback(
    (skillKey: string): number => {
      const grantsBySource = skillRankGrantsByKey[skillKey] ?? {};
      return Object.values(grantsBySource).reduce(
        (max, value) => Math.max(max, Math.max(0, Math.floor(value))),
        0,
      );
    },
    [skillRankGrantsByKey],
  );

  const skillSummaryByCategory = useMemo(() => {
    const mapCategory = (
      category: (typeof SKILL_REFERENCES)[number]["category"],
    ) => {
      return SKILL_REFERENCES.filter(
        (entry) => entry.category === category,
      ).map((reference) => {
        const rank = clampSkillRank(
          reference,
          getSkillRankByKey(skills, reference.key),
        );
        const grantedRank = getGrantedRank(reference.key);
        const effectiveRank = Math.max(rank, grantedRank);
        const rankBonus = getSkillBonusForRank(reference, effectiveRank);
        const hiddenBonus = skillChanceBonusesByKey[reference.key] ?? 0;
        const bonus = rankBonus + hiddenBonus;

        const value =
          reference.category === "advanced"
            ? String(bonus)
            : reference.characteristics
                .map((characteristic) =>
                  calculateSkillChance(
                    getCharacteristicTotal(characteristic),
                    reference.category === "battle",
                    bonus,
                  ).toFixed(1),
                )
                .join(" / ");

        const unlockedEffects = (reference.effectByRank ?? [])
          .slice(0, effectiveRank)
          .map((effect) => effect.trim())
          .filter(Boolean);

        return {
          key: reference.key,
          name: reference.name,
          value,
          unlockedEffects,
        };
      });
    };

    return {
      battle: mapCategory("battle"),
      basic: mapCategory("basic"),
      advanced: mapCategory("advanced"),
    };
  }, [skills, getCharacteristicTotal, getGrantedRank, skillChanceBonusesByKey]);

  const renderSkillSummaryGroup = (
    title: string,
    entries: Array<{
      key: string;
      name: string;
      value: string;
      unlockedEffects: string[];
    }>,
  ) => {
    return (
      <Stack gap="xs">
        <Text className={classes.skillGroupTitle}>{title}</Text>
        <Grid gutter="sm">
          {entries.map((entry) => (
            <Grid.Col key={entry.key} span={{ base: 12, sm: 6 }}>
              <div className={classes.skillCard}>
                <Group
                  justify="space-between"
                  align="baseline"
                  gap="xs"
                  wrap="nowrap"
                >
                  <Text weight="bold" size="sm">
                    {entry.name}
                  </Text>
                  <Text weight="bold" size="sm" className={classes.skillChance}>
                    {`${entry.value}%`}
                  </Text>
                </Group>
                {entry.unlockedEffects.length > 0 && (
                  <Stack gap="xs">
                    {entry.unlockedEffects.map((effect) => (
                      <Text key={effect} size="xs" color="muted" lineClamp={3}>
                        {effect}
                      </Text>
                    ))}
                  </Stack>
                )}
              </div>
            </Grid.Col>
          ))}
        </Grid>
      </Stack>
    );
  };

  return (
    <Stack gap="lg">
      <Grid gutter="md">
        <Grid.Col span={{ base: 12, lg: 6 }}>
          <Stack gap="md">
            <AttackTile />

            <UiTile
              title="Uzbrojenie"
              titleIcon={<Zap size={18} />}
              collapsible={false}
              className={classes.arsenalCard}
            >
              <WeaponLoadoutPanel readOnly />
            </UiTile>

            <DefenseReactionsTile />

            <OtherActionsTile />

            <MovementStatsTile />

            <UiTile
              title="Cechy"
              titleIcon={<Target size={18} />}
              collapsible={false}
            >
              <Stack gap="md">
                <Grid columns={10} gutter="sm">
                  {CHARACTERISTICS.map((characteristic) => (
                    <Grid.Col key={characteristic} span={{ base: 5, md: 2 }}>
                      <div className={classes.characteristicQuickCard}>
                        <Text className={classes.characteristicQuickKey}>
                          {characteristic}
                        </Text>
                        <Text className={classes.characteristicQuickValue}>
                          {Math.round(getCharacteristicTotal(characteristic))}
                        </Text>
                      </div>
                    </Grid.Col>
                  ))}
                </Grid>
              </Stack>
            </UiTile>

            <UiTile
              title="Ekwipunek"
              titleIcon={<Backpack size={18} />}
              collapsible={false}
            >
              <Stack gap="sm">
                <Textarea
                  placeholder="Wpisz cały ekwipunek postaci (przedmioty, zasoby, notatki)..."
                  autosize
                  minRows={8}
                  value={inventoryNotes}
                  onChange={(event) =>
                    updateInventoryNotes(event.currentTarget.value)
                  }
                />
                <AlchemyInventoryList />
              </Stack>
            </UiTile>
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 6 }}>
          <Stack gap="md">
            <MagicSkillsPanel />

            <UiTile
              title="Zdolności"
              titleIcon={<WandSparkles size={18} />}
              collapsible={false}
              className={classes.abilitiesTile}
            >
              <Stack gap="md">
                <TextInput
                  placeholder="Szukaj zdolności..."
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

                {character.abilities.abilities.length > 0 ? (
                  <ScrollArea h={560} type="always" offsetScrollbars>
                    <AbilityList
                      groups={filteredBattleAbilityGroups}
                      mode="battle"
                    />
                  </ScrollArea>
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
                {renderSkillSummaryGroup(
                  "Umiejętności bitewne",
                  skillSummaryByCategory.battle,
                )}
                {renderSkillSummaryGroup(
                  "Umiejętności podstawowe",
                  skillSummaryByCategory.basic,
                )}
                {renderSkillSummaryGroup(
                  "Umiejętności zaawansowane",
                  skillSummaryByCategory.advanced,
                )}
              </Stack>
            </UiTile>
          </Stack>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
