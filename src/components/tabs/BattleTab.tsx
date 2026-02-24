import {
  AbilityList,
  type AbilityListGroup,
} from "@/components/abilities/AbilityList";
import { MetricLane } from "@/components/ui/MetricLane";
import { PanelCard } from "@/components/ui/PanelCard";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { WeaponLoadoutPanel } from "@/components/weapons/WeaponLoadoutPanel";
import { resolveAbility } from "@/lib/abilityCatalog";
import {
  calculateCourage,
  calculateSkillChance,
  calculateSpeed,
} from "@/lib/calculations";
import {
  getSkillBonusForRank,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Grid,
  Group,
  NumberInput,
  ScrollArea,
  Stack,
  Text,
} from "@mantine/core";
import { Shield, Swords, WandSparkles, Zap } from "lucide-react";
import { useMemo } from "react";
import classes from "./BattleTab.module.css";

export function BattleTab() {
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const getTotalArmor = useCharacterStore((state) => state.getTotalArmor);
  const getInitiative = useCharacterStore((state) => state.getInitiative);
  const updateCombatStats = useCharacterStore(
    (state) => state.updateCombatStats,
  );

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
  const activeAbilitiesCount = battleAbilityGroups.find(
    (group) => group.key === "active",
  )?.items.length;
  const passiveAbilitiesCount = battleAbilityGroups.find(
    (group) => group.key === "passive",
  )?.items.length;

  return (
    <Stack gap="lg">
      <PanelCard padding="md" className={classes.heroCard}>
        <Group justify="space-between" align="center" gap="md" wrap="wrap">
          <PanelHeader icon={<Swords size={16} />} title="Centrum Bitwy" />
          <Group gap="xs">
            <Badge variant="dot" color="red" size="lg">
              Pancerz {totalArmor}
            </Badge>
            <Badge variant="dot" color="orange" size="lg">
              Inicjatywa {initiative.toFixed(1)}
            </Badge>
            <Badge variant="dot" color="yellow" size="lg">
              Odwaga {courage.toFixed(1)}
            </Badge>
          </Group>
        </Group>
      </PanelCard>

      <Grid gutter="md">
        <Grid.Col span={{ base: 12, lg: 6 }}>
          <PanelCard padding="md">
            <Stack gap="md">
              <PanelHeader
                icon={<Shield size={16} />}
                title="Defensywa i Tempo"
              />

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

              <Grid gutter="sm">
                <Grid.Col span={6}>
                  <NumberInput
                    label="Odporność"
                    value={character.combatStats.resistance}
                    onChange={(value) =>
                      updateCombatStats({ resistance: Number(value) || 0 })
                    }
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <NumberInput
                    label="Osłona"
                    value={character.combatStats.shieldBonus}
                    onChange={(value) =>
                      updateCombatStats({ shieldBonus: Number(value) || 0 })
                    }
                  />
                </Grid.Col>
              </Grid>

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
          </PanelCard>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 6 }}>
          <PanelCard padding="md">
            <Stack gap="md">
              <Group justify="space-between" align="center" wrap="wrap">
                <PanelHeader
                  icon={<WandSparkles size={16} />}
                  title="Gotowe Zdolności"
                />
                <Group gap="xs">
                  <Badge color="blue" variant="light">
                    Aktywne {activeAbilitiesCount ?? 0}
                  </Badge>
                  <Badge color="grape" variant="light">
                    Pasywne {passiveAbilitiesCount ?? 0}
                  </Badge>
                </Group>
              </Group>

              {character.abilities.abilities.length > 0 ? (
                <ScrollArea h={430} type="always" offsetScrollbars>
                  <AbilityList groups={battleAbilityGroups} mode="battle" />
                </ScrollArea>
              ) : (
                <Text size="sm" c="dimmed">
                  Nie masz jeszcze zdolności w tej postaci.
                </Text>
              )}
            </Stack>
          </PanelCard>
        </Grid.Col>
      </Grid>

      <PanelCard padding="md" className={classes.arsenalCard}>
        <Stack gap="md">
          <PanelHeader icon={<Zap size={16} />} title="Arsenał Bieżący" />
          <WeaponLoadoutPanel scrollAreaHeight={62} />
        </Stack>
      </PanelCard>
    </Stack>
  );
}
