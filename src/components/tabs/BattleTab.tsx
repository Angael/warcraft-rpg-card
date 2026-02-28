import { UiTile } from "@/components/UiTile";
import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { MetricLane } from "@/components/ui/MetricLane";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { WeaponLoadoutPanel } from "@/components/weapons/WeaponLoadoutPanel";
import { resolveAbility } from "@/lib/abilityCatalog";
import {
  calculateCourage,
  calculateSkillChance,
  calculateSpeed,
} from "@/lib/calculations";
import {
  SKILL_REFERENCES,
  clampSkillRank,
  getSkillBonusForRank,
  getSkillRankByKey,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  CloseButton,
  Grid,
  Group,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { Shield, WandSparkles, Zap } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import classes from "./BattleTab.module.css";
import { MagicSkillsPanel } from "../MagicSkillsPanel";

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
  const sta = getCharacteristicTotal("STA");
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
        return name.includes(needle) || description.includes(needle);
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
        <div className={classes.skillDeck}>
          {entries.map((entry) => (
            <div key={entry.key} className={classes.skillCard}>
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
          ))}
        </div>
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
                <PanelHeader
                  icon={<Shield size={16} />}
                  title="Obrona i Ruch"
                />

                <div className={classes.combatSummaryGrid}>
                  <div className={classes.combatSummaryItem}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Pancerz
                    </Text>
                    <Text fw={800} size="lg">
                      {totalArmor}
                    </Text>
                  </div>
                  <div className={classes.combatSummaryItem}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Inicjatywa
                    </Text>
                    <Text fw={800} size="lg">
                      {initiative.toFixed(1)}
                    </Text>
                  </div>
                  <div className={classes.combatSummaryItem}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Odwaga
                    </Text>
                    <Text fw={800} size="lg">
                      {courage.toFixed(1)}
                    </Text>
                  </div>
                </div>

                <div className={classes.combatSummaryGridWide}>
                  <div className={classes.combatSummaryItem}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Odporność
                    </Text>
                    <Text fw={800} size="lg">
                      {character.combatStats.resistance}
                    </Text>
                  </div>
                  <div className={classes.combatSummaryItem}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Osłona
                    </Text>
                    <Text fw={800} size="lg">
                      {character.combatStats.shieldBonus}
                    </Text>
                  </div>
                </div>

                <div className={classes.chipGrid}>
                  <div className={classes.chip}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Parada
                    </Text>
                    <Text fw={800} size="lg">
                      {parry.toFixed(1)}%
                    </Text>
                  </div>
                  <div className={classes.chip}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Unik
                    </Text>
                    <Text fw={800} size="lg">
                      {dodge.toFixed(1)}%
                    </Text>
                  </div>
                  <div className={classes.chip}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Koncentracja
                    </Text>
                    <Text fw={800} size="lg">
                      {concentration.toFixed(1)}%
                    </Text>
                  </div>
                  <div className={classes.chip}>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                      Wytrzymałość
                    </Text>
                    <Text fw={800} size="lg">
                      {endurance.toFixed(1)}%
                    </Text>
                  </div>
                </div>

                <div className={classes.laneGrid}>
                  <MetricLane
                    label="Ruch"
                    value={`${character.combatStats.movement.toFixed(1)} j`}
                  />
                  <MetricLane
                    label="Szarża"
                    value={`${character.combatStats.charge.toFixed(1)} j`}
                  />
                  <MetricLane
                    label="Bieg"
                    value={`${character.combatStats.run.toFixed(1)} j`}
                  />
                  <MetricLane
                    label="Szybkość"
                    value={calculateSpeed(agy).toFixed(1)}
                  />
                </div>
              </Stack>
            </UiTile>
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 6 }}>
          <Stack gap="md">
            <MagicSkillsPanel />

            <UiTile collapsible={false}>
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
                  <ScrollArea h={430} type="always" offsetScrollbars>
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
