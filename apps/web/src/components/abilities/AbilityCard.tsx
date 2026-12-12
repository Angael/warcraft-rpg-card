/**
 * Why: one owned ability on the sheet. An ability with a roll or core stats is a spell card: a stats block
 * (a side column; a strip above the text in battle and on phones, where the column would squeeze the text) with the success chance (orange percentage, its calculation on hover) and the core stats
 * in a fixed order (one row per cost resource, cast time, cooldown, range); then the rule text (a
 * transformation's own text when a path replaced it), the other stats, one line per changing
 * source and the player's note. A passive without stats is a frameless inscription.
 * A catalog ability is never edited, only annotated; a custom one has an editor. An owned active ability has
 * a "Użyj" button in its header (`usable`), with the campaign cooldown beside it; a state or buff that is on is
 * marked "aktywna" before its type.
 * Use in: AbilityList (manage and battle views).
 */
import { AbilityModifications } from "@/components/abilities/AbilityModifications";
import { AbilityNote } from "@/components/abilities/AbilityNote";
import { AbilityProse } from "@/components/abilities/AbilityProse";
import { AbilityQuest } from "@/components/abilities/AbilityQuest";
import { AbilityUse } from "@/components/abilities/AbilityUseButton";
import {
  AbilityTypeTags,
  renderRuleText,
} from "@/components/abilities/KeywordText";
import { LostNotice } from "@/components/abilities/LostNotice";
import {
  type CostPart,
  SIDE_FIELDS,
  type SideField,
  hasSpellStats,
  isEmptyValue,
  shortCooldown,
  splitCost,
  splitSpellStats,
  withRangeUnit,
} from "@/components/abilities/abilitySpellStats";
import {
  type AbilityTextStat,
  abilityTextView,
  repeatsName,
} from "@/components/abilities/abilityText";
import {
  abilityUseSpec,
  effectLeftText,
} from "@/components/abilities/abilityUse";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import {
  ManualTriggerButtons,
  fireManualTrigger,
  useManualTriggers,
} from "@/components/abilities/manualTriggers";
import { useFightLink } from "@/components/abilities/useAbilityUse";
import {
  FormulaBreakdown,
  FormulaText,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import { NotCounted } from "@/components/shared/NotCounted";
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import type { ResolvedAbility } from "@/domain/abilities/handbookAbilities";
import type { NotCountedNote } from "@/domain/combat/combatChance";
import {
  type ChanceBonus,
  type FormulaSegment,
  type FormulaValues,
  hasCombatTerm,
  resolveChance,
  resolveFormulas,
} from "@/lib/formula";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { Group, IconButton, Tooltip, cx } from "@/ui";
import {
  Crosshair,
  Edit3,
  Hourglass,
  Leaf,
  type LucideIcon,
  Pencil,
  RotateCcw,
  StickyNote,
  Trash2,
} from "lucide-react";
import { type ReactNode, useCallback, useMemo, useState } from "react";
import s from "./AbilityCard.module.css";

interface AbilityCardProps {
  abilityIndex: number;
  ability: ResolvedAbility;
  /** Engine view (#35); absent for custom abilities. */
  derived?: DerivedAbilityView;
  /** A custom ability (no catalog entry): marked, and editable via `onEdit`. */
  isCustom?: boolean;
  /** Granted and not bought: the engine restores it, so no remove action. */
  grantedOnly?: boolean;
  onEdit?: (index: number) => void;
  variant?: "default" | "battle";
  /** No delete/edit (battle view, abilities the save doesn't list yet). */
  readOnly?: boolean;
  /** The note can be written (counters, GM changes): on in every view. */
  noteEditable?: boolean;
  /** Override the character's formula values (stories). */
  values?: FormulaValues | null;
  /** The open character owns it: an active one gets a "Użyj" button (pays the cost, campaign cooldown). */
  usable?: boolean;
}

const FIELD_ICONS: Record<Exclude<SideField, "cost">, LucideIcon> = {
  castTime: Hourglass,
  cooldown: RotateCcw,
  range: Crosshair,
};

type Formula = Extract<FormulaSegment, { type: "formula" }>;

/** A stat value with formulas replaced by numbers, as plain text: the row's own tooltip explains it. */
const resolvePlain = (value: string, values: FormulaValues | null) => {
  if (!values) return { text: value, formulas: [] as Formula[] };
  const segments = resolveFormulas(value, values, true);
  return {
    text: segments
      .map((seg) => (seg.type === "text" ? seg.text : seg.result))
      .join(""),
    formulas: segments.filter((seg): seg is Formula => seg.type === "formula"),
  };
};

/** Success chance as an accent percentage (info tone when a combat bonus is in it); hover shows how it is built. "Pewne" shows nothing. */
function SpellChance({
  stat,
  chanceBonuses,
  notCounted = [],
  values,
}: {
  stat?: AbilityTextStat;
  chanceBonuses?: readonly ChanceBonus[];
  notCounted?: readonly NotCountedNote[];
  values: FormulaValues | null;
}) {
  if (!stat)
    return (
      <span className={s.chanceLine}>
        <span className={s.noRoll}>bez rzutu</span>
        <NotCounted notes={notCounted} />
      </span>
    );
  const raw = stat.value.trim();
  const seg = values
    ? resolveChance(raw, values, chanceBonuses).find(
        (part): part is Formula => part.type === "formula",
      )
    : undefined;
  if (!seg && /^pewn/i.test(raw))
    return notCounted.length ? <NotCounted notes={notCounted} /> : null;
  const number = seg ? seg.result : raw;
  const isNumber = /^-?\d+([,.]\d+)?$/.test(number);
  return (
    <span className={s.chanceLine}>
      <Tooltip
        kicker="Szansa na sukces"
        {...(seg
          ? { content: <FormulaBreakdown segment={seg} /> }
          : { title: raw })}
      >
        <span
          className={cx(s.chance, !isNumber && s.chanceText)}
          data-combat={(seg && hasCombatTerm(seg)) || undefined}
        >
          {number}
          {isNumber ? <small>%</small> : null}
        </span>
      </Tooltip>
      <NotCounted notes={notCounted} />
    </span>
  );
}

/** Side-column fact hint: what the stat is, its full value and, when a rule changed it, from what. */
function FactTooltip({
  label,
  value,
  formulas,
  changed,
  children,
}: {
  label: string;
  value: string;
  formulas: Formula[];
  changed?: AbilityTextStat["changed"];
  children: ReactNode;
}) {
  return (
    <Tooltip
      content={
        <div className={s.hint}>
          <span className={s.hintLabel}>{label}</span>
          <strong className={s.hintValue}>{value}</strong>
          {formulas.map((formula, i) => (
            <FormulaBreakdown key={i} segment={formula} />
          ))}
          {changed ? (
            <span>
              {changed.was ? `W podręczniku: ${changed.was}. ` : null}
              Zmienia: {changed.sources.join(", ")}.
            </span>
          ) : null}
        </div>
      }
    >
      {children}
    </Tooltip>
  );
}

function CostRow({
  part,
  whole,
  changed,
  values,
}: {
  part: CostPart;
  /** The whole cost, when the part is only its lead. */
  whole?: string;
  changed?: AbilityTextStat["changed"];
  values: FormulaValues | null;
}) {
  const { icon: Icon, tone } = RESOURCE_VISUALS[part.resource];
  const full = resolvePlain(whole ?? part.text, values);
  // The amount alone when the icon says the rest; "3 Energii + 3 Energii za turę" is shown whole.
  const shown = part.amount
    ? resolvePlain(part.amount, values).text
    : resolvePlain(part.text, values).text;
  return (
    <FactTooltip
      label="Koszt zdolności"
      value={full.text}
      formulas={full.formulas}
      changed={changed}
    >
      <div className={s.fact} data-tone={tone}>
        <Icon size={15} aria-hidden />
        <span className={s.factValue}>
          {shown}
          <span className={s.srOnly}> ({full.text})</span>
        </span>
      </div>
    </FactTooltip>
  );
}

function SideFacts({
  side,
  values,
}: {
  side: ReturnType<typeof splitSpellStats>["side"];
  values: FormulaValues | null;
}) {
  return (
    <div className={s.facts}>
      {SIDE_FIELDS.flatMap(({ field, label }) => {
        const stat = side[field];
        const empty = isEmptyValue(stat?.value);
        if (field === "cost" && stat && !empty)
          return splitCost(stat.value).map((part, i) => (
            <CostRow
              key={`cost-${i}`}
              part={part}
              whole={stat.full}
              changed={stat.changed}
              values={values}
            />
          ));
        const Icon =
          field === "cost" ? RESOURCE_VISUALS.other.icon : FIELD_ICONS[field];
        const raw = stat
          ? field === "range"
            ? withRangeUnit(stat.value)
            : stat.value
          : "";
        const { text, formulas } = resolvePlain(raw, values);
        const shown = field === "cooldown" ? shortCooldown(text) : text;
        return [
          <FactTooltip
            key={field}
            label={label}
            value={empty ? "brak" : (stat?.full ?? text)}
            formulas={formulas}
            changed={stat?.changed}
          >
            <div className={s.fact} data-empty={empty || undefined}>
              <Icon size={13} aria-hidden />
              <span className={s.factValue}>
                <span className={s.srOnly}>{label}: </span>
                {empty ? "—" : shown}
              </span>
            </div>
          </FactTooltip>,
        ];
      })}
    </div>
  );
}

/** Stats outside the side column (Wartość, Obrażenia…): one label + value line each. */
function ExtraStats({
  stats,
  values,
  chanceBonuses,
}: {
  stats: AbilityTextStat[];
  values: FormulaValues | null;
  chanceBonuses?: readonly ChanceBonus[];
}) {
  if (!stats.length) return null;
  return (
    <dl className={s.extra}>
      {stats.map((stat) => (
        <div key={stat.key} data-changed={stat.changed ? true : undefined}>
          <dt>{stat.label}</dt>
          <dd>
            <FormulaText
              text={stat.value}
              standalone
              chance={stat.label.toLowerCase() === "szansa"}
              chanceBonuses={chanceBonuses}
              values={values}
              renderText={renderRuleText}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function AbilityCard({
  abilityIndex,
  ability,
  derived,
  isCustom = false,
  grantedOnly = false,
  onEdit,
  variant = "default",
  readOnly = false,
  noteEditable = false,
  values: valuesOverride,
  usable = false,
}: AbilityCardProps) {
  const setAbilityNote = useCharacterStore((state) => state.setAbilityNote);
  const removeAbility = useCharacterStore((state) => state.removeAbility);
  const characterValues = useFormulaValues();
  const values =
    valuesOverride === undefined ? characterValues : valuesOverride;
  const [editingNote, setEditingNote] = useState(false);
  // Catalog text splits into prose and stats; a custom ability's text is the player's own.
  const text = useMemo(
    () =>
      isCustom
        ? { prose: ability.description, stats: [] }
        : abilityTextView(ability.description, derived),
    [ability.description, derived, isCustom],
  );
  const stats = useMemo(() => splitSpellStats(text.stats), [text.stats]);
  const note = ability.helperNote ?? "";
  const isBattle = variant === "battle";
  const isPhone = useMediaQuery("(max-width: 640px)");
  const isSpell = !ability.isPassive || hasSpellStats(stats);
  const activeEffect = useCharacterStore((state) =>
    ability.abilityId
      ? state.character.battle.active.find(
          (effect) => effect.entryId === ability.abilityId,
        )
      : undefined,
  );
  const activeLeft = activeEffect ? effectLeftText(activeEffect) : undefined;
  const useSpec = useMemo(
    () => (usable ? abilityUseSpec(ability, derived?.mechanics) : null),
    [usable, ability, derived?.mechanics],
  );
  const fight = useFightLink();
  const manual = useManualTriggers(
    usable && ability.abilityId ? [ability.abilityId] : [],
    "card",
    Boolean(fight),
  );
  const handleEdit = useCallback(() => {
    onEdit?.(abilityIndex);
  }, [abilityIndex, onEdit]);
  const handleDelete = useCallback(() => {
    const name = ability.name || "tę zdolność";
    if (window.confirm(`Czy na pewno chcesz usunąć "${name}"?`)) {
      removeAbility(abilityIndex);
    }
  }, [ability.name, abilityIndex, removeAbility]);
  const handleNoteSave = useCallback(
    (value: string) => setAbilityNote(abilityIndex, ability.abilityId, value),
    [abilityIndex, ability.abilityId, setAbilityNote],
  );

  const actions: ReactNode[] = [];
  if (noteEditable && !note && !editingNote)
    actions.push(
      <IconButton
        key="note"
        variant="subtle"
        size="sm"
        tooltip="Dodaj notatkę"
        onClick={() => setEditingNote(true)}
      >
        <StickyNote size={15} />
      </IconButton>,
    );
  if (!readOnly && isCustom && onEdit)
    actions.push(
      <IconButton
        key="edit"
        variant="subtle"
        size="sm"
        tooltip="Edytuj zdolność"
        onClick={handleEdit}
      >
        <Edit3 size={15} />
      </IconButton>,
    );
  if (!readOnly && !grantedOnly)
    actions.push(
      <IconButton
        key="delete"
        variant="subtle"
        size="sm"
        tone="danger"
        tooltip="Usuń zdolność"
        onClick={handleDelete}
      >
        <Trash2 size={15} />
      </IconButton>,
    );

  const kind = ability.quest
    ? "zadanie"
    : ability.isPassive
      ? "pasywna"
      : stats.type
        ? undefined
        : "aktywna";
  const tables = derived?.text ? undefined : ability.tables;
  // "+2 wybrane mikstury pierwszego poziomu": the name is the whole rule, so it is printed once.
  const prose = repeatsName(text.prose, ability.name) ? "" : text.prose;

  const body = (
    <>
      <header className={s.head}>
        <div className={s.titleBlock}>
          <h4 className={s.name}>
            {isSpell ? null : <Leaf size={15} className={s.leaf} aria-hidden />}
            {ability.name || "Nowa zdolność"}
            {isCustom ? (
              <Tooltip label="Zdolność własna (spoza podręcznika)">
                <Pencil size={13} className={s.mark} />
              </Tooltip>
            ) : null}
          </h4>
          <span className={s.sub}>
            {activeEffect ? (
              <Tooltip
                label={`Działa${activeLeft ? `: jeszcze ${activeLeft}` : " do zakończenia"}`}
              >
                {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard */}
                <span className={s.activeMark} tabIndex={0}>
                  aktywna
                </span>
              </Tooltip>
            ) : null}
            {activeEffect && (stats.type || kind) ? " · " : null}
            {stats.type ? <AbilityTypeTags value={stats.type.value} /> : null}
            {stats.type && kind ? " · " : null}
            {kind}
            {isSpell ? null : <NotCounted notes={derived?.notCounted ?? []} />}
            {derived?.legacy ? (
              <Tooltip label="Zdolność z dawnego zapisu: podręcznik jej nie przyznaje, a nie została wykupiona.">
                <span className={s.legacy}> · z dawnego zapisu</span>
              </Tooltip>
            ) : null}
          </span>
        </div>
        {actions.length || useSpec ? (
          <Group gap={2} wrap="nowrap" className={s.actions}>
            {actions}
            {useSpec ? <AbilityUse spec={useSpec} className={s.use} /> : null}
          </Group>
        ) : null}
      </header>
      {derived?.lostBy ? <LostNotice sources={derived.lostBy} /> : null}
      <ManualTriggerButtons
        views={manual}
        onFire={(view, pick) => fireManualTrigger(view, Boolean(fight), pick)}
      />

      {prose || tables ? (
        <AbilityProse
          text={prose}
          tables={tables}
          chanceBonuses={derived?.chanceBonuses}
          values={values}
          className={s.prose}
        />
      ) : text.prose || ability.quest ? null : (
        <p className={s.prose}>Brak opisu.</p>
      )}

      {ability.quest ? (
        <AbilityQuest quest={ability.quest} compact={isBattle} />
      ) : null}

      <ExtraStats
        stats={isSpell ? stats.rest : text.stats}
        values={values}
        chanceBonuses={derived?.chanceBonuses}
      />

      {derived ? (
        <AbilityModifications modifications={derived.modifications} />
      ) : null}

      <AbilityNote
        note={note}
        editing={editingNote}
        onEditingChange={setEditingNote}
        onSave={noteEditable ? handleNoteSave : undefined}
        chanceBonuses={derived?.chanceBonuses}
        compact={isBattle}
        values={values}
      />
    </>
  );

  if (!isSpell)
    return (
      <article className={cx(s.inscription, isBattle && s.battle)}>
        <div className={s.main}>{body}</div>
      </article>
    );

  return (
    <article
      className={cx(s.card, isBattle && s.battle)}
      data-layout={isBattle || isPhone ? "strip" : "side"}
    >
      <aside className={s.side}>
        <SpellChance
          stat={stats.chance}
          chanceBonuses={derived?.chanceBonuses}
          notCounted={derived?.notCounted}
          values={values}
        />
        <SideFacts side={stats.side} values={values} />
      </aside>
      <div className={s.main}>{body}</div>
    </article>
  );
}
