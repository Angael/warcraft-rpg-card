import { MetricLane } from "@/components/ui/MetricLane";
import { PanelCard } from "@/components/ui/PanelCard";
import { PanelHeader } from "@/components/ui/PanelHeader";
import {
  calculateCourage,
  calculateShotRange,
  calculateSkillChance,
  calculateSpeed,
  calculateThrowRange,
} from "@/lib/calculations";
import {
  getSkillBonusForRank,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Button,
  Grid,
  Group,
  NumberInput,
  Stack,
  Text,
} from "@mantine/core";
import { Shield, Swords, WandSparkles, Zap } from "lucide-react";
import { useMemo, useState } from "react";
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

  const weapons = character.weapons;
  const [activeWeaponIndex, setActiveWeaponIndex] = useState(0);

  const ws = getCharacteristicTotal("WS");
  const bs = getCharacteristicTotal("BS");
  const str = getCharacteristicTotal("STR");
  const agy = getCharacteristicTotal("AGY");
  const sta = getCharacteristicTotal("STA");
  const spt = getCharacteristicTotal("SPT");
  const per = getCharacteristicTotal("PER");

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

  const weapon = weapons[activeWeaponIndex] ?? null;
  const mbbRank = getSkillRankByName(
    character.skills,
    "Mistrzostwo Broni Białej (MBB)",
  );
  const mbsRank = getSkillRankByName(
    character.skills,
    "Mistrzostwo Broni Strzeleckiej (MBS)",
  );

  const activeWeaponStats = useMemo(() => {
    if (!weapon) {
      return {
        name: "Brak broni",
        chance: 0,
        rangeLabel: "-",
        damage: "Dodaj broń, aby zobaczyć szybkie statystyki.",
      };
    }

    const baseChance =
      weapon.type === "melee"
        ? ws + mbbRank * 10
        : weapon.type === "ranged" || weapon.type === "thrown"
          ? bs + mbsRank * 10
          : 0;

    const chance = Math.floor(baseChance + weapon.hitModifier);

    const rangeLabel =
      weapon.type === "ranged"
        ? `${calculateShotRange(per).toFixed(1)} j`
        : weapon.type === "thrown"
          ? `${calculateThrowRange(str).toFixed(1)} j`
          : "Wręcz";

    return {
      name: weapon.name.trim() || "Nienazwana broń",
      chance,
      rangeLabel,
      damage: weapon.damage.trim() || "Brak wpisanych obrażeń",
    };
  }, [weapon, ws, bs, mbbRank, mbsRank, per, str]);

  const battleAbilities = useMemo(() => {
    return [...character.abilities.abilities]
      .map((ability, index) => ({
        ...ability,
        label:
          ability.name?.trim() ||
          ability.abilityId?.trim() ||
          `Zdolność ${index + 1}`,
      }))
      .sort(
        (a, b) => Number(a.isPassive ?? false) - Number(b.isPassive ?? false),
      );
  }, [character.abilities.abilities]);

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
                    Aktywne{" "}
                    {
                      battleAbilities.filter((ability) => !ability.isPassive)
                        .length
                    }
                  </Badge>
                  <Badge color="grape" variant="light">
                    Pasywne{" "}
                    {
                      battleAbilities.filter((ability) =>
                        Boolean(ability.isPassive),
                      ).length
                    }
                  </Badge>
                </Group>
              </Group>

              {battleAbilities.length > 0 ? (
                <div className={classes.abilitiesGrid}>
                  {battleAbilities.slice(0, 14).map((ability, index) => (
                    <div
                      key={`${ability.abilityId ?? ability.label}-${index}`}
                      className={classes.abilityItem}
                    >
                      <Group justify="space-between" align="center" gap="xs">
                        <Text fw={700} size="sm" lineClamp={1}>
                          {ability.label}
                        </Text>
                        <Badge
                          size="xs"
                          color={ability.isPassive ? "grape" : "blue"}
                          variant="light"
                        >
                          {ability.isPassive ? "Pasywna" : "Aktywna"}
                        </Badge>
                      </Group>
                      <Text size="xs" c="dimmed" lineClamp={3}>
                        {ability.description?.trim() || "Brak opisu."}
                      </Text>
                    </div>
                  ))}
                </div>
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

          {weapons.length > 0 ? (
            <Group gap="xs">
              {weapons.map((entry, index) => (
                <Button
                  key={`${entry.name}-${index}`}
                  size="compact-sm"
                  variant={index === activeWeaponIndex ? "filled" : "light"}
                  onClick={() => setActiveWeaponIndex(index)}
                >
                  {entry.name.trim() || `Broń ${index + 1}`}
                </Button>
              ))}
            </Group>
          ) : (
            <Text size="sm" c="dimmed">
              Nie masz dodanej broni. Dodaj ją w sekcji Statystyki, aby
              odblokować szybkie podsumowanie walki.
            </Text>
          )}

          <div className={classes.weaponFocus}>
            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
              Wybrana broń
            </Text>
            <Text fw={900} size="xl" lh={1.1}>
              {activeWeaponStats.name}
            </Text>
            <Group gap="md">
              <Badge color="teal" variant="light" size="lg">
                Trafienie {activeWeaponStats.chance}%
              </Badge>
              <Badge color="indigo" variant="light" size="lg">
                Zasięg {activeWeaponStats.rangeLabel}
              </Badge>
            </Group>
            <Text size="sm" c="gray.8">
              Obrażenia: {activeWeaponStats.damage}
            </Text>
          </div>
        </Stack>
      </PanelCard>
    </Stack>
  );
}
