import { UiTile } from "@/components/UiTile";
import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { BattleMetricCell } from "@/components/tabs/battle/BattleMetricCell";
import { OwnedPotionsTile } from "@/components/tabs/battle/OwnedPotionsTile";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { WeaponLoadoutPanel } from "@/components/weapons/WeaponLoadoutPanel";
import { resolveAbility } from "@/lib/abilityCatalog";
import {
  calculateCourage,
  calculateShotRange,
  calculateSkillChance,
  calculateSpeed,
  calculateThrowRange,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import {
  SKILL_REFERENCES,
  clampSkillRank,
  getSkillBonusForRank,
  getSkillRankByKey,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTICS } from "@/types/enums";
import {
  CloseButton,
  Grid,
  Group,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import {
  Activity,
  ArrowRight,
  Brain,
  Flame,
  Gauge,
  Hand,
  Heart,
  Move,
  Shield,
  Sword,
  Target,
  WandSparkles,
  Wind,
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
  const getTotalArmor = useCharacterStore((state) => state.getTotalArmor);
  const getInitiative = useCharacterStore((state) => state.getInitiative);
  const skillRankGrantsByKey = useCharacterStore(
    (state) => state.character.grantLedger.skillRankGrantsByKey,
  );
  const skills = useCharacterStore((state) => state.character.skills);

  const ws = getCharacteristicTotal("WS");
  const agy = getCharacteristicTotal("AGY");
  const str = getCharacteristicTotal("STR");
  const sta = getCharacteristicTotal("STA");
  const per = getCharacteristicTotal("PER");
  const spt = getCharacteristicTotal("SPT");

  const getBattleSkillBonus = (name: string): number => {
    const rank = getSkillRankByName(character.skills, name);
    const reference = getSkillReferenceByName(name);
    return reference ? getSkillBonusForRank(reference, rank) : 0;
  };

  const parry = calculateSkillChance(ws, true, getBattleSkillBonus("Parada"));
  const dodge = calculateSkillChance(agy, true, getBattleSkillBonus("Unik"));
  const concentration = calculateSkillChance(
    spt,
    true,
    getBattleSkillBonus("Koncentracja"),
  );
  const endurance = calculateSkillChance(
    sta,
    true,
    getBattleSkillBonus("Wytrzymałość"),
  );

  const courage = calculateCourage(character.experience.level, spt);
  const initiative = getInitiative();
  const totalArmor = getTotalArmor();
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
        const bonus = getSkillBonusForRank(reference, effectiveRank);

        const chance =
          reference.characteristics.length === 0
            ? "-"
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
          chance,
          unlockedEffects,
        };
      });
    };

    return {
      battle: mapCategory("battle"),
      basic: mapCategory("basic"),
      advanced: mapCategory("advanced"),
    };
  }, [skills, getCharacteristicTotal, getGrantedRank]);

  const renderSkillSummaryGroup = (
    title: string,
    entries: Array<{
      key: string;
      name: string;
      chance: string;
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
                  <Text fw={700} size="sm">
                    {entry.name}
                  </Text>
                  <Text fw={700} size="sm" className={classes.skillChance}>
                    {entry.chance}%
                  </Text>
                </Group>
                {entry.unlockedEffects.length > 0 && (
                  <Stack gap="xs">
                    {entry.unlockedEffects.map((effect) => (
                      <Text key={effect} size="xs" c="dimmed" lineClamp={3}>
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
            <UiTile
              title="Uzbrojenie"
              titleIcon={<Zap size={18} />}
              collapsible={false}
              className={classes.arsenalCard}
            >
              <WeaponLoadoutPanel readOnly />
            </UiTile>

            <UiTile collapsible={false}>
              <Stack gap="md">
                <PanelHeader icon={<Shield size={16} />} title="Zasięg" />
                <Grid gutter="sm">
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <BattleMetricCell
                      label="Strzał"
                      value={`${calculateShotRange(per).toFixed(1)} j`}
                      icon={<Target size={16} />}
                      tone="range"
                      surfaceClassName={classes.laneCell}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <BattleMetricCell
                      label="Rzut"
                      value={`${calculateThrowRange(str).toFixed(1)} j`}
                      icon={<Hand size={16} />}
                      tone="range"
                      surfaceClassName={classes.laneCell}
                    />
                  </Grid.Col>
                </Grid>
              </Stack>
            </UiTile>

            <UiTile collapsible={false}>
              <Stack gap="md">
                <PanelHeader icon={<Shield size={16} />} title="Obrona" />

                <Grid gutter="sm">
                  <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <BattleMetricCell
                      label="Pancerz"
                      value={String(totalArmor)}
                      icon={<Shield size={16} />}
                      tone="defense"
                      surfaceClassName={classes.combatSummaryItem}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <BattleMetricCell
                      label="Inicjatywa"
                      value={initiative.toFixed(1)}
                      icon={<Gauge size={16} />}
                      tone="defense"
                      surfaceClassName={classes.combatSummaryItem}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
                    <BattleMetricCell
                      label="Odwaga"
                      value={courage.toFixed(1)}
                      icon={<Flame size={16} />}
                      tone="defense"
                      surfaceClassName={classes.combatSummaryItem}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <BattleMetricCell
                      label="Odporność"
                      value={String(character.combatStats.resistance)}
                      icon={<Shield size={16} />}
                      tone="defense"
                      surfaceClassName={classes.combatSummaryItem}
                    />
                  </Grid.Col>
                </Grid>

                <Grid gutter="sm">
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <BattleMetricCell
                      label="Parada"
                      value={`${parry.toFixed(1)}%`}
                      icon={<Sword size={16} />}
                      tone="defense"
                      surfaceClassName={classes.chip}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <BattleMetricCell
                      label="Unik"
                      value={`${dodge.toFixed(1)}%`}
                      icon={<Wind size={16} />}
                      tone="defense"
                      surfaceClassName={classes.chip}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <BattleMetricCell
                      label="Koncentracja"
                      value={`${concentration.toFixed(1)}%`}
                      icon={<Brain size={16} />}
                      tone="defense"
                      surfaceClassName={classes.chip}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <BattleMetricCell
                      label="Wytrzymałość"
                      value={`${endurance.toFixed(1)}%`}
                      icon={<Heart size={16} />}
                      tone="defense"
                      surfaceClassName={classes.chip}
                    />
                  </Grid.Col>
                </Grid>
              </Stack>
            </UiTile>

            <UiTile collapsible={false}>
              <Stack gap="md">
                <PanelHeader icon={<Target size={16} />} title="Cechy" />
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

            <UiTile collapsible={false}>
              <Stack gap="md">
                <PanelHeader icon={<Shield size={16} />} title="Ruch" />
                <Grid gutter="sm">
                  <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                    <BattleMetricCell
                      label="Ruch"
                      value={`${character.combatStats.movement.toFixed(1)} j`}
                      icon={<Move size={16} />}
                      tone="movement"
                      surfaceClassName={classes.laneCell}
                      tooltip={GAME_TOOLTIPS.ruch}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                    <BattleMetricCell
                      label="Szarża"
                      value={`${character.combatStats.charge.toFixed(1)} j`}
                      icon={<ArrowRight size={16} />}
                      tone="movement"
                      surfaceClassName={classes.laneCell}
                      tooltip={GAME_TOOLTIPS.szarza}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                    <BattleMetricCell
                      label="Bieg"
                      value={`${character.combatStats.run.toFixed(1)} j`}
                      icon={<Activity size={16} />}
                      tone="movement"
                      surfaceClassName={classes.laneCell}
                      tooltip={GAME_TOOLTIPS.bieg}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                    <BattleMetricCell
                      label="Szybkość"
                      value={calculateSpeed(agy).toFixed(1)}
                      icon={<Zap size={16} />}
                      tone="movement"
                      surfaceClassName={classes.laneCell}
                      tooltip={GAME_TOOLTIPS.szybkosc}
                    />
                  </Grid.Col>
                </Grid>
              </Stack>
            </UiTile>
            <OwnedPotionsTile />
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 6 }}>
          <Stack gap="md">
            <MagicSkillsPanel />

            <UiTile collapsible={false} className={classes.abilitiesTile}>
              <Stack gap="md">
                <PanelHeader
                  icon={<WandSparkles size={16} />}
                  title="Zdolności"
                />
                <TextInput
                  placeholder="Szukaj zdolności..."
                  value={abilityQuery}
                  onChange={(event) =>
                    setAbilityQuery(event.currentTarget.value)
                  }
                  rightSection={
                    abilityQuery ? (
                      <CloseButton
                        aria-label="Wyczyść wyszukiwanie"
                        onClick={() => setAbilityQuery("")}
                      />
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
                  <Text size="sm" c="dimmed">
                    Nie masz jeszcze zdolności w tej postaci.
                  </Text>
                )}
              </Stack>
            </UiTile>

            <UiTile
              title="Wszystkie umiejętności"
              titleIcon={<Shield size={18} />}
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
