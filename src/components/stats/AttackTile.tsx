/**
 * Why: centralize battle attack math and universal attack reminders outside the weapon loadout tile.
 * Use in: battle tab quick-reference where attack mode rules should stay visible even without a weapon selected.
 * Keep out: per-weapon descriptions, inventory editing, and equipment management.
 */
import { UiTile } from "@/components/UiTile";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { PanelHeader } from "@/components/ui/PanelHeader";
import {
  calculateCriticalHitChance,
  calculateShotRange,
  calculateThrownWeaponRange,
  calculateWeaponHitCalculation,
  getCriticalDamageMultiplier,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByName } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { SegmentedControl, Stack, Text } from "@mantine/core";
import {
  ArrowRight,
  Crosshair,
  Hand,
  Sparkles,
  Sword,
  Target,
  Zap,
} from "lucide-react";
import { type ReactNode, useState } from "react";

type AttackMode = "melee" | "shot" | "throw" | "improvised";

interface AttackPanelRow {
  label: string;
  value: string;
  tooltip?: string;
}

interface AttackPanelCardProps {
  icon: ReactNode;
  title: string;
  accent: string;
  rows: AttackPanelRow[];
  note?: string;
}

const ATTACK_MODE_OPTIONS: Array<{ label: string; value: AttackMode }> = [
  { label: "Walka Wręcz", value: "melee" },
  { label: "Strzał", value: "shot" },
  { label: "Rzut", value: "throw" },
  { label: "Broń Improwizowana", value: "improvised" },
];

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

function AttackPanelCard({
  icon,
  title,
  accent,
  rows,
  note,
}: AttackPanelCardProps) {
  return (
    <div className={battleClasses.attackPanelCard}>
      <div className={battleClasses.attackPanelHead}>
        <div className={battleClasses.attackPanelIcon}>{icon}</div>
        <div className={battleClasses.attackPanelMeta}>
          <Text className={battleClasses.attackPanelAccent}>{accent}</Text>
          <Text className={battleClasses.attackPanelTitle}>{title}</Text>
        </div>
      </div>

      <div className={battleClasses.attackPanelRows}>
        {rows.map((row) => (
          <div
            key={`${title}-${row.label}`}
            className={battleClasses.attackPanelRow}
          >
            {row.tooltip ? (
              <BetterTooltip label={row.tooltip} multiline maw={420}>
                <Text className={battleClasses.attackPanelLabel}>
                  {row.label}
                </Text>
              </BetterTooltip>
            ) : (
              <Text className={battleClasses.attackPanelLabel}>
                {row.label}
              </Text>
            )}
            <Text className={battleClasses.attackPanelValue}>{row.value}</Text>
          </div>
        ))}
      </div>

      {note ? (
        <Text className={battleClasses.attackPanelNote}>{note}</Text>
      ) : null}
    </div>
  );
}

export function AttackTile() {
  const [mode, setMode] = useState<AttackMode>("melee");
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const ws = getCharacteristicTotal("WS");
  const bs = getCharacteristicTotal("BS");
  const str = getCharacteristicTotal("STR");
  const agy = getCharacteristicTotal("AGY");
  const per = getCharacteristicTotal("PER");
  const mbbRank = getSkillRankByName(
    character.skills,
    "Mistrzostwo Broni Białej (MBB)",
  );
  const mbsRank = getSkillRankByName(
    character.skills,
    "Mistrzostwo Broni Strzeleckiej (MBS)",
  );

  const meleeHit = calculateWeaponHitCalculation(
    "melee",
    ws,
    bs,
    mbbRank,
    mbsRank,
    0,
  );
  const chargeHit = calculateWeaponHitCalculation(
    "melee",
    ws,
    bs,
    mbbRank,
    mbsRank,
    10,
  );
  const shotHit = calculateWeaponHitCalculation(
    "ranged",
    ws,
    bs,
    mbbRank,
    mbsRank,
    0,
  );
  const throwHit = calculateWeaponHitCalculation(
    "thrown",
    ws,
    bs,
    mbbRank,
    mbsRank,
    0,
  );

  const improvisedHitChance = Math.floor(ws + mbbRank * 10 - 10);
  const chargeDamageBonus = floorTenths(agy / 20);
  const shotRange = calculateShotRange(per);
  const throwRange = calculateThrownWeaponRange(str);
  const criticalHitChance = calculateCriticalHitChance(per);
  const criticalDamageMultiplier = getCriticalDamageMultiplier();

  const modePanels =
    mode === "melee"
      ? [
          {
            icon: <Sword size={18} />,
            title: "Atak podstawowy",
            accent: "walka w zwarciu",
            rows: [
              {
                label: "Trafienie",
                value: meleeHit.totalChanceLabel,
                tooltip: `${meleeHit.equationShorthand}\n${meleeHit.breakdownLabel}`,
              },
              { label: "Zasięg", value: "zwarcie" },
            ],
          },
          {
            icon: <ArrowRight size={18} />,
            title: "Szarża",
            accent: "atak ruchowy",
            rows: [
              {
                label: "Trafienie",
                value: chargeHit.totalChanceLabel,
                tooltip: `${chargeHit.equationShorthand}\n${chargeHit.breakdownLabel}`,
              },
              {
                label: "Bonus obrażeń",
                value: `+${formatMetric(chargeDamageBonus)} dmg`,
              },
              { label: "Czas", value: "1 tura" },
              { label: "Koszt", value: "1 Kondycji" },
            ],
          },
        ]
      : mode === "shot"
        ? [
            {
              icon: <Crosshair size={18} />,
              title: "Strzał podstawowy",
              accent: "atak dystansowy",
              rows: [
                {
                  label: "Trafienie",
                  value: shotHit.totalChanceLabel,
                  tooltip: `${shotHit.equationShorthand}\n${shotHit.breakdownLabel}`,
                },
                {
                  label: "Zasięg",
                  value: `${formatMetric(shotRange)} j`,
                  tooltip: GAME_TOOLTIPS.zasiegStrzalu,
                },
                {
                  label: "Strzał w zwarciu",
                  value: "-20",
                  tooltip: GAME_TOOLTIPS.karaZaStrzalWZwarciu,
                },
              ],
            },
            {
              icon: <Sparkles size={18} />,
              title: "Celowanie",
              accent: "akcja typu inne",
              rows: [
                {
                  label: "Premia",
                  value: "+10 traf.",
                  tooltip: GAME_TOOLTIPS.celowanie,
                },
                {
                  label: "Czas",
                  value: "0,5 tury",
                  tooltip: GAME_TOOLTIPS.celowanie,
                },
                {
                  label: "Dotyczy",
                  value: "Strzału podst.",
                  tooltip: GAME_TOOLTIPS.celowanie,
                },
              ],
            },
          ]
        : mode === "throw"
          ? [
              {
                icon: <Target size={18} />,
                title: "Rzut",
                accent: "broń miotana",
                rows: [
                  {
                    label: "Trafienie",
                    value: throwHit.totalChanceLabel,
                    tooltip: `${throwHit.equationShorthand}\n${throwHit.breakdownLabel}`,
                  },
                  {
                    label: "Zasięg",
                    value: `${formatMetric(throwRange)} j`,
                    tooltip:
                      "Strzał podstawowy bronią miotaną. Równanie: 5 + 1/15 STR",
                  },
                  {
                    label: "Strzał w zwarciu",
                    value: "-20",
                    tooltip: GAME_TOOLTIPS.karaZaStrzalWZwarciu,
                  },
                ],
              },
              {
                icon: <Zap size={18} />,
                title: "Założenia",
                accent: "czytaj jako skrót",
                rows: [
                  { label: "Baza", value: "BS + MBB" },
                  { label: "Typ", value: "broń miotana" },
                  { label: "Formuła zasięgu", value: "5 + 1/15 STR" },
                ],
                note: "Pokazuje standardowy rzut dedykowaną bronią miotaną. Nietypowe wyjątki rozpatruj osobno.",
              },
            ]
          : [
              {
                icon: <Hand size={18} />,
                title: "Broń improwizowana",
                accent: "zwarcie i improwizacja",
                rows: [
                  {
                    label: "Trafienie",
                    value: `${improvisedHitChance}%`,
                    tooltip: `WS + MBB - 10\nWS(${ws}) + MBB(${mbbRank * 10}) - 10`,
                  },
                  { label: "Zasięg", value: "zwarcie" },
                  {
                    label: "Strzał w zwarciu",
                    value: "-20",
                    tooltip: GAME_TOOLTIPS.karaZaStrzalWZwarciu,
                  },
                  { label: "Kara improw.", value: "-10 traf." },
                ],
              },
              {
                icon: <Sword size={18} />,
                title: "Obrażenia",
                accent: "reguła podstawowa",
                rows: [
                  { label: "Goła pięść", value: "1 + 1/20 STR" },
                  { label: "Jednoręczna", value: "1d6-1 + 1/20 STR" },
                  { label: "Dwuręczna", value: "1d10-2 + 1/10 STR" },
                ],
                note: "Kara -10 dotyczy improwizowanej broni. Goła pięść ma własne obrażenia bazowe.",
              },
            ];

  return (
    <UiTile collapsible={false}>
      <Stack gap="md">
        <PanelHeader icon={<Sword size={16} />} title="Atak" />

        <SegmentedControl
          fullWidth
          radius="xl"
          size="sm"
          className={battleClasses.modeTabs}
          value={mode}
          onChange={(value) => setMode((value as AttackMode) ?? "melee")}
          data={ATTACK_MODE_OPTIONS}
        />

        <div className={battleClasses.attackModeGrid}>
          {modePanels.map((panel) => (
            <AttackPanelCard
              key={panel.title}
              icon={panel.icon}
              title={panel.title}
              accent={panel.accent}
              rows={panel.rows}
              note={panel.note}
            />
          ))}
        </div>

        <div className={battleClasses.attackModeGrid}>
          <AttackPanelCard
            icon={<Sparkles size={18} />}
            title="Trafienie krytyczne"
            accent="reguła wspólna"
            rows={[
              {
                label: "Szansa",
                value: `${formatMetric(criticalHitChance)}%`,
                tooltip: GAME_TOOLTIPS.trafienieKrytyczne,
              },
              {
                label: "Obrażenia",
                value: `${formatMetric(criticalDamageMultiplier * 100)}%`,
                tooltip: GAME_TOOLTIPS.obrazeniaKrytyczne,
              },
            ]}
          />

          <div
            className={`${battleClasses.attackPanelCard} ${battleClasses.attackScaleCard}`}
          >
            <div className={battleClasses.attackPanelHead}>
              <div className={battleClasses.attackPanelIcon}>
                <Target size={18} />
              </div>
              <div className={battleClasses.attackPanelMeta}>
                <Text className={battleClasses.attackPanelAccent}>
                  reguła wspólna
                </Text>
                <Text className={battleClasses.attackPanelTitle}>
                  Rozmiar celu
                </Text>
              </div>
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
          </div>
        </div>
      </Stack>
    </UiTile>
  );
}
