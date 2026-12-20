import { FormulaBreakdown } from "@/components/shared/FormulaText";
import { NotCounted } from "@/components/shared/NotCounted";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import {
  type BasicAttackChance,
  type NotCountedNote,
  basicAttackChance,
} from "@/domain/combat/combatChance";
import {
  type WeaponHitCalculation,
  calculateChargeDamageBonus,
  calculateCriticalHitChance,
  calculateShotRange,
  calculateThrownWeaponRange,
  calculateWeaponHitCalculation,
  getCriticalDamageMultiplier,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { ruleList } from "@/lib/handbookRules";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { statBreakdowns } from "@/lib/statBreakdowns";
import { useCharacterStore } from "@/store/characterStore";
import { useAttackWeapon } from "@/store/useAttackWeapon";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
/**
 * Why: centralize battle attack math and universal attack reminders outside the weapon loadout tile.
 * Use in: battle tab quick-reference where attack mode rules should stay visible even without a weapon selected.
 * Keep out: per-weapon descriptions, inventory editing, and equipment management.
 */
import { Breakdown, Segmented, Stack, Stat, Text, Tooltip, UiTile } from "@/ui";
import { Sword } from "lucide-react";
import { type ReactNode, useState } from "react";

type AttackMode = "melee" | "shot" | "throw" | "improvised";

interface AttackPanelRow {
  label: string;
  value: string;
  tooltip?: ReactNode;
  /** A combat bonus is in the value (info tone). */
  combat?: boolean;
  notCounted?: readonly NotCountedNote[];
}

interface AttackPanelCardProps {
  title: string;
  rows: AttackPanelRow[];
}

const ATTACK_MODE_OPTIONS: Array<{ label: string; value: AttackMode }> = [
  { label: "Walka Wręcz", value: "melee" },
  { label: "Strzał", value: "shot" },
  { label: "Rzut", value: "throw" },
  { label: "Improwizowany", value: "improvised" },
];

/** "Rozmiar" in the handbook: "mają 10 mniej szansy na trafienie"; a size without such a line has no modifier. */
const TARGET_SIZE_MODIFIERS = ruleList("keyword:rozmiar").map(
  ({ name, text }) => {
    const [, amount, direction] =
      /(\d+) (mniej|więcej) szansy na trafienie/u.exec(text) ?? [];
    return {
      label: name.charAt(0) + name.slice(1).toLocaleLowerCase("pl"),
      value: amount ? `${direction === "mniej" ? "-" : "+"}${amount}` : "0",
    };
  },
);

const formatMetric = (value: number): string =>
  Number.isInteger(value) ? String(value) : value.toFixed(1);

/** The basic attack/shot hit row with this character's combat bonuses, for the weapon picked in the basic actions. */
const combatHitRow = (chance: BasicAttackChance): AttackPanelRow => ({
  label: "Trafienie",
  value: `${chance.total}%`,
  combat: chance.combat,
  notCounted: chance.notCounted,
  tooltip: (
    <Breakdown
      title="Szansa trafienia"
      rows={chance.rows.map((row) =>
        row.combat
          ? {
              label: (
                <Text as="span" color="info">
                  {row.label}
                </Text>
              ),
              value: (
                <Text as="span" color="info">
                  {row.value}
                </Text>
              ),
            }
          : row,
      )}
      total={{ label: "Razem", value: `${chance.total}%` }}
    />
  ),
});

const hitTooltip = (
  hit: WeaponHitCalculation,
  extra?: { label: string; value: string },
): ReactNode => {
  const rows = extra ? [...hit.breakdownParts, extra] : hit.breakdownParts;
  const total = extra ? hit.totalChance + Number(extra.value) : hit.totalChance;
  return (
    <Breakdown
      title="Szansa trafienia"
      rows={rows}
      total={{ label: "Razem", value: `${total}%` }}
    />
  );
};

function AttackPanelCard({ title, rows }: AttackPanelCardProps) {
  return (
    <div className={battleClasses.attackPanelCard}>
      <Text className={battleClasses.attackPanelTitle}>{title}</Text>

      <div className={battleClasses.attackPanelRows}>
        {rows.map((row) => {
          const content = (
            <div className={battleClasses.attackPanelRow}>
              <Text
                className={
                  row.tooltip
                    ? `${battleClasses.attackPanelLabel} ${battleClasses.attackPanelLabelHinted}`
                    : battleClasses.attackPanelLabel
                }
              >
                {row.label}
              </Text>
              <Text
                className={battleClasses.attackPanelValue}
                data-combat={row.combat || undefined}
              >
                {row.value}
              </Text>
            </div>
          );
          const notCounted = row.notCounted?.length ? (
            <NotCounted notes={row.notCounted} />
          ) : null;

          if (!row.tooltip)
            return (
              <div key={`${title}-${row.label}`}>
                {content}
                {notCounted}
              </div>
            );

          return (
            <div
              key={`${title}-${row.label}`}
              className={battleClasses.attackPanelRowWrap}
            >
              <Tooltip
                {...(typeof row.tooltip === "string"
                  ? { label: row.tooltip, width: 420 }
                  : { content: row.tooltip, size: "sm" as const })}
              >
                {content}
              </Tooltip>
              {notCounted}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AttackTile() {
  const [mode, setMode] = useState<AttackMode>("melee");
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const ws = getCharacteristicTotal("WS");
  const bs = getCharacteristicTotal("BS");
  const str = getCharacteristicTotal("STR");
  const agy = getCharacteristicTotal("AGY");
  const per = getCharacteristicTotal("PER");
  const character = useCharacterStore((state) => state.character);
  const derived = useDerivedCharacter();
  const attackPick = useAttackWeapon("basicAttack");
  const shotPick = useAttackWeapon("basicShot");
  const { skillRanks } = derived;
  const explained = statBreakdowns(character, derived);
  const mbbRank = getSkillRankByKey(
    skillRanks,
    "skill:mistrzostwo_broni_bialej",
  );
  const mbsRank = getSkillRankByKey(
    skillRanks,
    "skill:mistrzostwo_broni_strzeleckiej",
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
  const throwHit = calculateWeaponHitCalculation(
    "thrown",
    ws,
    bs,
    mbbRank,
    mbsRank,
    0,
  );

  const improvisedHitChance = Math.floor(ws + mbbRank * 10 - 10);
  const athleticsRank = getSkillRankByKey(skillRanks, "skill:atletyka");
  const chargeDamageBonus = calculateChargeDamageBonus(agy, athleticsRank);
  const shotRange = calculateShotRange(per);
  const throwRange = calculateThrownWeaponRange(str);
  const criticalHitChance = calculateCriticalHitChance(per);
  const criticalDamageMultiplier = getCriticalDamageMultiplier();

  const modePanels =
    mode === "melee"
      ? [
          {
            title: "Atak podstawowy",
            rows: [
              combatHitRow(
                basicAttackChance(
                  derived,
                  "basicAttack",
                  attackPick.weapon,
                  attackPick.withShield,
                ),
              ),
            ],
          },
          {
            title: "Szarża",
            rows: [
              {
                label: "Trafienie",
                value: chargeHit.totalChanceLabel,
                tooltip: hitTooltip(chargeHit),
              },
              {
                label: "Bonus obrażeń",
                value: `+${formatMetric(chargeDamageBonus)} dmg`,
                tooltip: <FormulaBreakdown segment={explained.chargeDamage} />,
              },
              { label: "Czas", value: "1 tura" },
              { label: "Koszt", value: "1 Kondycji" },
            ],
          },
        ]
      : mode === "shot"
        ? [
            {
              title: "Strzał podstawowy",
              rows: [
                combatHitRow(
                  basicAttackChance(
                    derived,
                    "basicShot",
                    shotPick.weapon,
                    shotPick.withShield,
                  ),
                ),
                {
                  label: "Zasięg",
                  value: `${formatMetric(shotRange)} j`,
                  tooltip: (
                    <FormulaBreakdown
                      segment={explained.shotRange}
                      note={GAME_TOOLTIPS.zasiegStrzalu}
                    />
                  ),
                },
                {
                  label: "W zwarciu",
                  value: "-20%",
                  tooltip: GAME_TOOLTIPS.karaZaStrzalWZwarciu,
                },
              ],
            },
            {
              title: "Celowanie",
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
                title: "Rzut",
                rows: [
                  {
                    label: "Trafienie",
                    value: throwHit.totalChanceLabel,
                    tooltip: hitTooltip(throwHit),
                  },
                  {
                    label: "Zasięg",
                    value: `${formatMetric(throwRange)} j`,
                    tooltip: (
                      <FormulaBreakdown
                        segment={explained.thrownWeaponRange}
                        note="Strzał podstawowy bronią miotaną."
                      />
                    ),
                  },
                  {
                    label: "W zwarciu",
                    value: "-20",
                    tooltip: GAME_TOOLTIPS.karaZaStrzalWZwarciu,
                  },
                ],
              },
            ]
          : [
              {
                title: "Atak improwizowany",
                rows: [
                  {
                    label: "Trafienie",
                    value: `${improvisedHitChance}%`,
                    tooltip: hitTooltip(meleeHit, {
                      label: "Improwizowana broń",
                      value: "-10",
                    }),
                  },
                  { label: "Kara improw.", value: "-10 traf." },
                ],
              },
              {
                title: "Obrażenia",
                rows: [
                  {
                    label: "Goła pięść",
                    value: explained.fistDamage.result,
                    tooltip: (
                      <FormulaBreakdown segment={explained.fistDamage} />
                    ),
                  },
                  {
                    label: "Jednoręczna",
                    value: explained.improvisedOneHanded.result,
                    tooltip: (
                      <FormulaBreakdown
                        segment={explained.improvisedOneHanded}
                      />
                    ),
                  },
                  {
                    label: "Dwuręczna",
                    value: explained.improvisedTwoHanded.result,
                    tooltip: (
                      <FormulaBreakdown
                        segment={explained.improvisedTwoHanded}
                      />
                    ),
                  },
                ],
              },
            ];

  return (
    <UiTile title="Atak" titleIcon={<Sword size={18} />} collapsible={false}>
      <Stack gap="md">
        <Segmented
          fullWidth
          aria-label="Rodzaj ataku"
          className={battleClasses.modeTabs}
          value={mode}
          onChange={setMode}
          options={ATTACK_MODE_OPTIONS}
        />

        <div className={battleClasses.attackModeGrid}>
          {modePanels.map((panel) => (
            <AttackPanelCard
              key={panel.title}
              title={panel.title}
              rows={panel.rows}
            />
          ))}
        </div>

        <div className={battleClasses.attackModeGrid}>
          <AttackPanelCard
            title="Trafienie krytyczne"
            rows={[
              {
                label: "Szansa",
                value: `${formatMetric(criticalHitChance)}%`,
                tooltip: (
                  <FormulaBreakdown
                    segment={explained.criticalChance}
                    note={GAME_TOOLTIPS.trafienieKrytyczne}
                  />
                ),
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
            <Text className={battleClasses.attackPanelTitle}>Rozmiar celu</Text>

            <div className={battleClasses.attackScaleGrid}>
              {TARGET_SIZE_MODIFIERS.map((modifier) => (
                <Stat
                  key={modifier.label}
                  className={battleClasses.attackScaleCell}
                  layout="center"
                  size="sm"
                  label={modifier.label}
                  value={modifier.value}
                />
              ))}
            </div>
          </div>
        </div>
      </Stack>
    </UiTile>
  );
}
