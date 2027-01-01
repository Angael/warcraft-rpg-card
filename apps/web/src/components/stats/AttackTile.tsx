import { UseButton } from "@/components/abilities/use/UseButton";
import {
  type UseTable,
  useUseTable,
} from "@/components/abilities/use/useTable";
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import { OtherwiseLines, OtherwiseMark } from "@/components/shared/Otherwise";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import {
  type AttackKind,
  isAttackCounted,
} from "@/domain/abilities/charges/charges";
import { isWearing } from "@/domain/abilities/use/useStatus";
import { basicAttack } from "@/domain/abilities/use/uses";
import { characterChargeDamage } from "@/domain/character/combatSummary";
import {
  type CharacterDerived,
  sourceLabel,
} from "@/domain/engine/characterDerived";
import { RIDING_ACTIONS_LABEL } from "@/domain/engine/riding";
import { type Otherwise, otherwise } from "@/domain/engine/situational";
import {
  type WeaponHitCalculation,
  calculateCriticalHitChance,
  calculateShotRange,
  calculateThrownWeaponRange,
  calculateWeaponHitCalculation,
  getCriticalDamageMultiplier,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { ruleList } from "@/lib/handbookRules";
import { signedOrZero, withMinus } from "@/lib/signed";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { statBreakdowns } from "@/lib/statBreakdowns";
import { useCharacterStore } from "@/store/characterStore";
import {
  useDerivedCharacter,
  useLastingCharacter,
} from "@/store/useDerivedCharacter";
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
  modified?: boolean;
  tooltip?: ReactNode;
  /** What it is in some situations, listed under the tooltip. */
  otherwise?: Otherwise[];
}

interface AttackPanelCardProps {
  title: string;
  rows: AttackPanelRow[];
  /** A basic attack that counts for the character's charges. */
  attack?: AttackKind;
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
      value: Number(amount ?? 0) * (direction === "mniej" ? -1 : 1),
    };
  },
);

const formatMetric = (value: number): string =>
  Number.isInteger(value) ? String(value) : value.toFixed(1);

/** A hit chance with the penalty for fighting on a mount at Jeździectwo (2). */
const withHitBonuses = (
  hit: WeaponHitCalculation,
  { riding, modifierLabels }: CharacterDerived,
  bonus?: CharacterDerived["improvisedHit"],
): WeaponHitCalculation => {
  const parts = bonus?.parts ?? [];
  const penalty = riding.mounted ? riding.actions : 0;
  if (!penalty && !parts.length) return hit;
  const totalChance =
    hit.totalChance + penalty + parts.reduce((sum, p) => sum + p.amount, 0);
  return {
    ...hit,
    totalChance,
    totalChanceLabel: `${totalChance}%`,
    breakdownParts: [
      ...hit.breakdownParts,
      ...(penalty
        ? [{ label: RIDING_ACTIONS_LABEL, value: String(penalty) }]
        : []),
      ...parts.map((p) => ({
        label: sourceLabel(p.sourceId, modifierLabels),
        value: signedOrZero(p.amount),
      })),
    ],
  };
};

const hitTooltip = (
  hit: WeaponHitCalculation,
  extra?: { label: string; value: number },
): ReactNode => {
  const rows = extra
    ? [...hit.breakdownParts, { ...extra, value: signedOrZero(extra.value) }]
    : hit.breakdownParts;
  const total = extra ? hit.totalChance + extra.value : hit.totalChance;
  return (
    <Breakdown
      title="Szansa trafienia"
      rows={rows}
      total={{ label: "Razem", value: `${withMinus(total)}%` }}
    />
  );
};

function AttackPanelCard({
  title,
  rows,
  attack,
  table,
}: AttackPanelCardProps & { table: UseTable }) {
  return (
    <div className={battleClasses.attackPanelCard}>
      <div className={battleClasses.attackPanelHead}>
        <Text className={battleClasses.attackPanelTitle}>{title}</Text>
        {attack &&
        (isAttackCounted(table.character) ||
          isWearing(table.character.uses)) ? (
          <UseButton use={basicAttack(attack, title)} table={table} />
        ) : null}
      </div>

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
                data-modified={row.modified || undefined}
              >
                {row.value}
                <OtherwiseMark lines={row.otherwise} />
              </Text>
            </div>
          );

          if (!row.tooltip)
            return <div key={`${title}-${row.label}`}>{content}</div>;

          return (
            <Tooltip
              key={`${title}-${row.label}`}
              {...(typeof row.tooltip === "string"
                ? { label: row.tooltip, width: 420 }
                : {
                    content: (
                      <>
                        {row.tooltip}
                        <OtherwiseLines lines={row.otherwise} />
                      </>
                    ),
                    size: "sm" as const,
                  })}
            >
              {content}
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
}

export function AttackTile() {
  const table = useUseTable();
  const [mode, setMode] = useState<AttackMode>("melee");
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const ws = getCharacteristicTotal("WS");
  const bs = getCharacteristicTotal("BS");
  const str = getCharacteristicTotal("STR");
  const per = getCharacteristicTotal("PER");
  const character = useCharacterStore((state) => state.character);
  const derived = useDerivedCharacter();
  const lasting = useLastingCharacter();
  /** A temporary bonus counts in it now. */
  const isModified = (stat: "meleeHit" | "shotHit" | "throwHit") =>
    derived.derivedStats[stat].bonus.total !==
    lasting.derivedStats[stat].bonus.total;
  const inSituations = (
    stat: "meleeHit" | "shotHit" | "throwHit" | "criticalChance",
    shown: number,
  ) =>
    otherwise(derived, (sheet) => sheet.derivedStats[stat].bonus, shown, "%");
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

  const melee = calculateWeaponHitCalculation(
    "melee",
    ws,
    bs,
    mbbRank,
    mbsRank,
    0,
  );
  const meleeHit = withHitBonuses(
    melee,
    derived,
    derived.derivedStats.meleeHit.bonus,
  );
  const improvisedHit = withHitBonuses(melee, derived, derived.improvisedHit);
  const chargeHit = withHitBonuses(
    calculateWeaponHitCalculation("melee", ws, bs, mbbRank, mbsRank, 10),
    derived,
    derived.derivedStats.chargeHit.bonus,
  );
  const shotHit = withHitBonuses(
    calculateWeaponHitCalculation("ranged", ws, bs, mbbRank, mbsRank, 0),
    derived,
    derived.derivedStats.shotHit.bonus,
  );
  const throwHit = withHitBonuses(
    calculateWeaponHitCalculation("thrown", ws, bs, mbbRank, mbsRank, 0),
    derived,
    derived.derivedStats.throwHit.bonus,
  );

  const improvisedHitChance = improvisedHit.totalChance - 10;
  const chargeDamageBonus = characterChargeDamage(character);
  const shotRange = calculateShotRange(per);
  const throwRange = calculateThrownWeaponRange(str);
  const criticalHitChance =
    calculateCriticalHitChance(per) +
    derived.derivedStats.criticalChance.bonus.total;
  const criticalDamageMultiplier = getCriticalDamageMultiplier();

  const modePanels: AttackPanelCardProps[] =
    mode === "melee"
      ? [
          {
            title: "Atak podstawowy",
            attack: "melee",
            rows: [
              {
                label: "Trafienie",
                value: meleeHit.totalChanceLabel,
                modified: isModified("meleeHit"),
                tooltip: hitTooltip(meleeHit),
                otherwise: inSituations("meleeHit", meleeHit.totalChance),
              },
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
              attack: "shot",
              rows: [
                {
                  label: "Trafienie",
                  value: shotHit.totalChanceLabel,
                  modified: isModified("shotHit"),
                  tooltip: hitTooltip(shotHit),
                  otherwise: inSituations("shotHit", shotHit.totalChance),
                },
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
                  value: "−20%",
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
                attack: "shot",
                rows: [
                  {
                    label: "Trafienie",
                    value: throwHit.totalChanceLabel,
                    modified: isModified("throwHit"),
                    tooltip: hitTooltip(throwHit),
                    otherwise: inSituations("throwHit", throwHit.totalChance),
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
                    value: "−20",
                    tooltip: GAME_TOOLTIPS.karaZaStrzalWZwarciu,
                  },
                ],
              },
            ]
          : [
              {
                title: "Atak improwizowany",
                attack: "melee",
                rows: [
                  {
                    label: "Trafienie",
                    value: `${improvisedHitChance}%`,
                    tooltip: hitTooltip(improvisedHit, {
                      label: "Improwizowana broń",
                      value: -10,
                    }),
                  },
                  { label: "Kara improw.", value: "−10 traf." },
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
            <AttackPanelCard key={panel.title} {...panel} table={table} />
          ))}
        </div>

        <div className={battleClasses.attackModeGrid}>
          <AttackPanelCard
            title="Trafienie krytyczne"
            table={table}
            rows={[
              {
                label: "Szansa",
                value: `${formatMetric(criticalHitChance)}%`,
                otherwise: inSituations("criticalChance", criticalHitChance),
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
                  value={signedOrZero(modifier.value)}
                />
              ))}
            </div>
          </div>
        </div>
      </Stack>
    </UiTile>
  );
}
