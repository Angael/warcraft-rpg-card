/**
 * Why: surface the most-used attack modifiers in one quick-reference battle tile.
 * Use in: battle-focused stat layouts that need melee, crit, and targeting reminders.
 * Keep out: weapon loadout details and full combat rules logic.
 */
import { UiTile } from "@/components/UiTile";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import { BattleMetricCell } from "@/components/tabs/battle/BattleMetricCell";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { calculateCriticalHitChance } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { Grid, Stack, Text } from "@mantine/core";
import { ArrowRight, Crosshair, Sparkles, Sword, Target } from "lucide-react";

const TARGET_SIZE_MODIFIERS = [
  { label: "Bardzo mały", value: "-10" },
  { label: "Mały", value: "-5" },
  { label: "Średni", value: "0" },
  { label: "Duży", value: "+5" },
  { label: "Bardzo duży", value: "+10" },
] as const;

const floorTenths = (value: number): number => Math.floor(value * 10) / 10;

const formatMetric = (value: number): string =>
  Number.isInteger(value) ? String(value) : value.toFixed(1);

export function AttackStatsTile() {
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const agy = getCharacteristicTotal("AGY");
  const per = getCharacteristicTotal("PER");
  const chargeDamageBonus = floorTenths(agy / 20);
  const criticalHitChance = calculateCriticalHitChance(per);

  return (
    <UiTile collapsible={false}>
      <Stack gap="md">
        <PanelHeader icon={<Sword size={16} />} title="Atak" />

        <Grid gutter="sm">
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Szarża"
              value="+10 traf."
              icon={<ArrowRight size={16} />}
              tone="attack"
              surfaceClassName={battleClasses.combatSummaryItem}
              tooltip={GAME_TOOLTIPS.szarza}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Bonus obrażeń"
              value={`+${formatMetric(chargeDamageBonus)} dmg`}
              icon={<Sword size={16} />}
              tone="attack"
              surfaceClassName={battleClasses.combatSummaryItem}
              tooltip={GAME_TOOLTIPS.szarza}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Traf. krytyczne"
              value={`${formatMetric(criticalHitChance)}%`}
              icon={<Sparkles size={16} />}
              tone="attack"
              surfaceClassName={battleClasses.combatSummaryItem}
              tooltip={GAME_TOOLTIPS.trafienieKrytyczne}
            />
          </Grid.Col>
        </Grid>

        <Grid gutter="sm">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Strzał w zwarciu"
              value="-20"
              icon={<Crosshair size={16} />}
              tone="attack"
              surfaceClassName={battleClasses.chip}
              tooltip={GAME_TOOLTIPS.karaZaStrzalWZwarciu}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Koszt szarży"
              value="1 Kondycji"
              icon={<Target size={16} />}
              tone="attack"
              surfaceClassName={battleClasses.chip}
              tooltip={GAME_TOOLTIPS.szarza}
            />
          </Grid.Col>
        </Grid>

        <div className={battleClasses.attackNote}>
          <div className={battleClasses.attackNoteHeader}>
            <Target size={16} />
            <Text fw={800} className={battleClasses.attackNoteTitle}>
              Modyfikator trafienia za rozmiar celu
            </Text>
          </div>

          <div className={battleClasses.attackScaleGrid}>
            {TARGET_SIZE_MODIFIERS.map((modifier) => (
              <div
                key={modifier.label}
                className={battleClasses.attackScaleChip}
              >
                <Text className={battleClasses.attackScaleValue}>
                  {modifier.value}
                </Text>
                <Text className={battleClasses.attackScaleLabel}>
                  {modifier.label}
                </Text>
              </div>
            ))}
          </div>

          <Text
            size="xs"
            className={battleClasses.attackNoteText}
            title={GAME_TOOLTIPS.modyfikatorTrafieniaZaRozmiarCelu}
          >
            Poza tą skalą modyfikator zmienia się dalej o 5 za każdy kolejny
            rozmiar, zgodnie z podręcznikiem.
          </Text>
        </div>
      </Stack>
    </UiTile>
  );
}
