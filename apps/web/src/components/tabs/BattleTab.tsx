import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import { SkillBonusBreakdown } from "@/components/shared/skillBreakdown";
import { AttackTile } from "@/components/stats/AttackTile";
import { DefenseReactionsTile } from "@/components/stats/DefenseReactionsTile";
import { MovementStatsTile } from "@/components/stats/MovementStatsTile";
import { OtherActionsTile } from "@/components/stats/OtherActionsTile";
import { WeaponLoadoutPanel } from "@/components/weapons/WeaponLoadoutPanel";
import type { DerivedSkill } from "@/domain/engine/derive";
import { fuzzySearch } from "@/lib/fuzzy";
import {
  SKILL_REFERENCES,
  getSkillBonusForRank,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { CHARACTERISTICS } from "@/types/enums";
import {
  Group,
  IconButton,
  SimpleGrid,
  Stack,
  Stat,
  Text,
  Tooltip,
  UiTile,
} from "@/ui";
import { Grid, ScrollArea, TextInput, Textarea } from "@mantine/core";
import {
  Backpack,
  BookOpenText,
  Target,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { MagicSkillsPanel } from "../MagicSkillsPanel";
import classes from "./BattleTab.module.css";

export function BattleTab() {
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );

  const [abilityQuery, setAbilityQuery] = useState("");
  const derived = useDerivedCharacter();

  const battleAbilityGroups = useMemo<AbilityListGroup[]>(() => {
    const resolved = buildAbilityItems(character.abilities.abilities, derived);

    const active = resolved.filter((entry) => !entry.ability.isPassive);
    const passive = resolved.filter((entry) => entry.ability.isPassive);

    return [
      { key: "active", label: "Aktywne", items: active },
      { key: "passive", label: "Pasywne", items: passive },
    ];
  }, [character.abilities.abilities, derived]);

  const filteredBattleAbilityGroups = useMemo(() => {
    if (!abilityQuery.trim()) return battleAbilityGroups;
    return battleAbilityGroups.map((group) => ({
      ...group,
      items: fuzzySearch(group.items, abilityQuery, ({ ability }) => [
        ability.name,
        ability.description,
        ability.helperNote,
      ]),
    }));
  }, [battleAbilityGroups, abilityQuery]);

  const skillSummaryByCategory = useMemo(() => {
    const mapCategory = (
      category: (typeof SKILL_REFERENCES)[number]["category"],
    ) =>
      SKILL_REFERENCES.filter((entry) => entry.category === category).map(
        (reference) => {
          const skill = derived.skills[reference.key] as DerivedSkill;
          const value =
            reference.category === "advanced"
              ? String(skill.bonus)
              : skill.chances.map((chance) => chance.toFixed(1)).join(" / ");
          const breakdown = (
            <SkillBonusBreakdown
              key={reference.key}
              title={reference.name}
              skill={skill}
              rankBonus={getSkillBonusForRank(reference, skill.rank)}
              labels={derived.modifierLabels}
              chanceFrom={
                reference.category === "advanced"
                  ? undefined
                  : {
                      battle: reference.category === "battle",
                      stats: reference.characteristics.map((stat) => ({
                        stat,
                        value: derived.characteristics[stat].total,
                      })),
                    }
              }
            />
          );
          const unlockedEffects = (reference.effectByRank ?? [])
            .slice(0, skill.rank)
            .map((effect) => effect.trim())
            .filter(Boolean);
          return {
            key: reference.key,
            name: reference.name,
            value,
            breakdown,
            unlockedEffects,
          };
        },
      );

    return {
      battle: mapCategory("battle"),
      basic: mapCategory("basic"),
      advanced: mapCategory("advanced"),
    };
  }, [derived]);

  const renderSkillSummaryGroup = (
    title: string,
    entries: Array<{
      key: string;
      name: string;
      value: string;
      breakdown: ReactNode;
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
                  <Tooltip size="sm" content={entry.breakdown}>
                    <Text
                      as="span"
                      weight="bold"
                      size="sm"
                      className={classes.skillChance}
                    >
                      {`${entry.value}%`}
                    </Text>
                  </Tooltip>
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
                <SimpleGrid minColWidth={120} spacing="sm">
                  {CHARACTERISTICS.map((characteristic) => (
                    <Stat
                      key={characteristic}
                      layout="split"
                      size="lg"
                      label={characteristic}
                      value={Math.round(getCharacteristicTotal(characteristic))}
                    />
                  ))}
                </SimpleGrid>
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
              rightSection={
                <TextInput
                  className={classes.abilitySearch}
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
              }
            >
              <Stack gap="md">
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
