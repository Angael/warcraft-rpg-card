/**
 * Why: one owned ability on the sheet. An ability with a roll or core stats is a spell card: a stats block
 * (a side column; a strip above the text in battle and on phones, where the column would squeeze the text) with the success chance (orange percentage, its calculation on hover) and the core stats
 * in a fixed order (one row per cost resource, cast time, cooldown, range); then the rule text (a
 * transformation's own text when a path replaced it), the other stats, one line per changing
 * source and the player's note. A passive without stats is a frameless inscription.
 * A catalog ability is never edited, only annotated; a custom one has an editor.
 * Use in: AbilityList (manage and battle views).
 */
import { AbilityModifications } from "@/components/abilities/AbilityModifications";
import { AbilityNote } from "@/components/abilities/AbilityNote";
import {
  AbilityProse,
  ActionRow,
  placeActions,
} from "@/components/abilities/AbilityProse";
import { AbilityQuest } from "@/components/abilities/AbilityQuest";
import { AdvancesLine } from "@/components/abilities/AdvancesLine";
import {
  AbilityTypeTags,
  renderRuleText,
} from "@/components/abilities/KeywordText";
import {
  ClosedCircleNotice,
  LostNotice,
} from "@/components/abilities/LostNotice";
import { ManualMark } from "@/components/abilities/ManualMark";
import {
  QuestTracker,
  SheetQuestTracker,
} from "@/components/abilities/QuestTracker";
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
  type DerivedAbilityView,
  type OtherwiseStat,
  advancesOfView,
} from "@/components/abilities/derivedAbilityView";
import { UseButton } from "@/components/abilities/use/UseButton";
import { stockOf } from "@/components/abilities/use/UseParts";
import type { UseTable } from "@/components/abilities/use/useTable";
import {
  FormulaBreakdown,
  FormulaText,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import {
  type OtherwiseLine,
  OtherwiseLines,
  OtherwiseMark,
} from "@/components/shared/Otherwise";
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import { hasAdvances } from "@/domain/abilities/advances";
import type { ResolvedAbility } from "@/domain/abilities/handbookAbilities";
import { usesOf } from "@/domain/abilities/use/uses";
import type { QuestState } from "@/domain/quests/quests";
import {
  type ChanceBonus,
  type FormulaSegment,
  type FormulaValues,
  resolveChance,
  resolveFormulas,
} from "@/lib/formula";
import { lessMotion } from "@/lib/lessMotion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { IconButton, Tooltip, cx } from "@/ui";
import {
  Crosshair,
  Edit3,
  Hourglass,
  Leaf,
  type LucideIcon,
  Pencil,
  RotateCcw,
  Star,
  StickyNote,
  Trash2,
} from "lucide-react";
import {
  Fragment,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import s from "./AbilityCard.module.css";

interface AbilityCardProps {
  abilityIndex: number;
  ability: ResolvedAbility;
  /** Engine view (#35); absent for custom abilities. */
  derived?: DerivedAbilityView;
  /** A quest ability's progress; tracked here when `noteEditable`. */
  quest?: QuestState;
  /** A custom ability (no catalog entry): marked, and editable via `onEdit`. */
  isCustom?: boolean;
  /** Granted and not bought: the engine restores it, so no remove action. */
  grantedOnly?: boolean;
  onEdit?: (index: number) => void;
  variant?: "default" | "battle";
  /** No delete/edit (battle view, abilities the save doesn't list yet). */
  readOnly?: boolean;
  /** The note can be written (counters, GM changes), the ability starred and a quest marked: on in every view of the player's own sheet. */
  noteEditable?: boolean;
  /** Override the character's formula values (stories). */
  values?: FormulaValues | null;
  /** The player's own sheet: what the "use" buttons work on. Without it there are none. */
  table?: UseTable;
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

/** Success chance as an orange percentage; hover shows how it is built. "Pewne" shows nothing. */
function SpellChance({
  stat,
  chanceBonuses,
  changed,
  otherwise,
  values,
}: {
  stat?: AbilityTextStat;
  otherwise?: readonly OtherwiseStat[];
  chanceBonuses?: readonly ChanceBonus[];
  /** A temporary bonus counts in it now. */
  changed?: boolean;
  values: FormulaValues | null;
}) {
  if (!stat) return <span className={s.noRoll}>bez rzutu</span>;
  const raw = stat.value.trim();
  const seg = values
    ? resolveChance(raw, values, chanceBonuses).find(
        (part): part is Formula => part.type === "formula",
      )
    : undefined;
  if (!seg && /^pewn/i.test(raw)) return null;
  const number = seg ? seg.result : raw;
  const isNumber = /^-?\d+([,.]\d+)?$/.test(number);
  return (
    <ChanceNumber
      number={number}
      isNumber={isNumber}
      changed={changed}
      seg={seg}
      raw={raw}
      otherwise={
        isNumber
          ? otherwise?.map(({ label, change = 0, from }) => ({
              label,
              value: `${Number(number) + change}%`,
              from,
            }))
          : undefined
      }
    />
  );
}

/** It jumps when the number changes on screen: a stance taken on one card shows on the cards it helps. */
function ChanceNumber({
  number,
  isNumber,
  changed,
  seg,
  raw,
  otherwise,
}: {
  otherwise?: readonly OtherwiseLine[];
  number: string;
  isNumber: boolean;
  changed?: boolean;
  seg?: Formula;
  raw: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useRef(number);
  useEffect(() => {
    if (seen.current === number) return;
    seen.current = number;
    if (lessMotion()) return;
    ref.current?.animate(
      [
        { scale: 1 },
        { scale: 1.32, offset: 0.35 },
        { scale: 0.96, offset: 0.7 },
        { scale: 1 },
      ],
      { duration: 520, easing: "ease-out" },
    );
  }, [number]);
  return (
    <Tooltip
      kicker="Szansa na sukces"
      {...(seg || otherwise?.length
        ? {
            content: (
              <>
                {seg ? <FormulaBreakdown segment={seg} /> : raw}
                <OtherwiseLines lines={otherwise} />
              </>
            ),
          }
        : { title: raw })}
    >
      <span
        ref={ref}
        className={cx(
          s.chance,
          changed && s.modified,
          !isNumber && s.chanceText,
        )}
      >
        {number}
        {isNumber ? <small>%</small> : null}
        <OtherwiseMark lines={otherwise} />
      </span>
    </Tooltip>
  );
}

/** The unit after the result when the value is nothing more than that ("7 j."); undefined when it says more. */
const unitOfResult = (value: string, formulas: Formula[]) => {
  const [formula] = formulas;
  if (!formula || formulas.length > 1 || !value.startsWith(formula.result))
    return undefined;
  const unit = value.slice(formula.result.length);
  return /^(\s*\p{L}+\.?)?$/u.test(unit) ? unit : undefined;
};

/**
 * Side-column fact hint: what the stat is, its full value and, when a rule changed it, from what.
 * A value that is only the calculation's result stands once, as that result.
 */
function FactTooltip({
  label,
  value,
  formulas,
  changed,
  otherwise,
  children,
}: {
  otherwise?: readonly OtherwiseLine[];
  label: string;
  value: string;
  formulas: Formula[];
  changed?: AbilityTextStat["changed"];
  children: ReactNode;
}) {
  const unit = unitOfResult(value, formulas);
  return (
    <Tooltip
      content={
        <div className={s.hint}>
          <span className={s.hintLabel}>{label}</span>
          {unit === undefined ? (
            <strong className={s.hintValue}>{value}</strong>
          ) : null}
          {formulas.map((formula, i) => (
            <FormulaBreakdown
              key={i}
              segment={formula}
              inline={formulas.length > 1}
              unit={unit}
            />
          ))}
          {changed ? (
            <span>
              {changed.was ? `W podręczniku: ${changed.was}. ` : null}
              Zmienia: {changed.sources.join(", ")}.
            </span>
          ) : null}
          <OtherwiseLines lines={otherwise} />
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
  // The amount alone when the icon says the rest; a cost paid again follows it ("6+3").
  const base = resolvePlain(part.amount ?? part.text, values).text;
  const shown = !part.again
    ? base
    : part.amount === ""
      ? `+${part.again}`
      : base.replace(/^[\d,.]+/, (first) => `${first}+${part.again}`);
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
  otherwise,
  values,
}: {
  otherwise?: DerivedAbilityView["otherwise"];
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
        const lines = otherwise?.[label.toLowerCase()]?.map(
          ({ value = "", ...line }) => ({
            ...line,
            value: resolvePlain(value, values).text,
          }),
        );
        return [
          <FactTooltip
            key={field}
            label={label}
            value={empty ? "brak" : (stat?.full ?? text)}
            formulas={formulas}
            changed={stat?.changed}
            otherwise={lines}
          >
            <div className={s.fact} data-empty={empty || undefined}>
              <Icon size={13} aria-hidden />
              <span className={s.factValue}>
                <span className={s.srOnly}>{label}: </span>
                {empty ? "—" : shown}
                <OtherwiseMark lines={lines} />
              </span>
            </div>
          </FactTooltip>,
        ];
      })}
    </div>
  );
}

/** An asterisk with a tooltip of its own, for a value that is more than one number. */
export function OtherwiseHint({
  lines,
  values,
}: {
  lines: readonly OtherwiseStat[] | undefined;
  values: FormulaValues | null;
}) {
  if (!lines?.length) return null;
  const shown = lines.map(({ value = "", ...line }) => ({
    ...line,
    value: resolvePlain(value, values).text,
  }));
  return (
    <Tooltip content={<OtherwiseLines lines={shown} />}>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard */}
      <span className={s.otherwise} tabIndex={0}>
        <OtherwiseMark lines={shown} />
      </span>
    </Tooltip>
  );
}

/** Stats outside the side column (Wartość, Obrażenia…): one label + value line each. */
function ExtraStats({
  stats,
  values,
  chanceBonuses,
  otherwise,
}: {
  otherwise?: DerivedAbilityView["otherwise"];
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
            <OtherwiseHint
              lines={otherwise?.[stat.label.toLowerCase()]}
              values={values}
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
  quest,
  isCustom = false,
  grantedOnly = false,
  onEdit,
  variant = "default",
  readOnly = false,
  noteEditable = false,
  values: valuesOverride,
  table,
}: AbilityCardProps) {
  const setAbilityNote = useCharacterStore((state) => state.setAbilityNote);
  const setAbilityFavorite = useCharacterStore(
    (state) => state.setAbilityFavorite,
  );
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
  // With the stats there is room for the card's own actions; beside the name they would wrap it.
  const isStrip = isSpell && (isBattle || isPhone);
  const star = noteEditable ? (
    <IconButton
      variant="subtle"
      size="sm"
      tone={ability.favorite ? "accent" : "neutral"}
      tooltip={ability.favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
      tooltipProps={{ placement: "bottom" }}
      onClick={() =>
        setAbilityFavorite(abilityIndex, ability.abilityId, !ability.favorite)
      }
    >
      <Star size={15} fill={ability.favorite ? "currentColor" : "none"} />
    </IconButton>
  ) : null;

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

  // Nothing to use in an ability a path took away, or one of a circle that is closed now.
  const grows = hasAdvances(prose);
  const isUsable = !derived?.lostBy && !derived?.closedCircle;
  const uses = useMemo(
    () =>
      table && ability.abilityId && isUsable
        ? usesOf(table.character, ability.abilityId)
        : [],
    [table, ability.abilityId, isUsable],
  );
  const buttons = table
    ? uses.map((own) => ({
        at: own.at ?? "",
        button: <UseButton key={own.key} use={own} table={table} />,
        stock: stockOf(own, table),
      }))
    : [];
  const named = buttons.filter(({ at }) => !at);
  const useActions = buttons.filter(({ at }) => at);
  const placed = new Set([...placeActions(prose, useActions).values()].flat());

  const body = (
    <>
      <header className={s.head}>
        {(actions.length && !isSpell) || named.length ? (
          <div className={s.headEnd}>
            {isSpell ? null : actions}
            {named.map(({ button }) => button)}
          </div>
        ) : null}
        <div>
          <div className={s.nameRow}>
            <h4 className={s.name}>
              {isSpell ? null : (
                <Leaf size={15} className={s.leaf} aria-hidden />
              )}
              {ability.name || "Nowa zdolność"}
              {isCustom ? (
                <Tooltip label="Zdolność własna (spoza podręcznika)">
                  <Pencil size={13} className={s.mark} />
                </Tooltip>
              ) : null}
            </h4>
            {isStrip ? null : star}
          </div>
          <span className={s.sub}>
            {stats.type ? <AbilityTypeTags value={stats.type.value} /> : null}
            {stats.type && kind ? " · " : null}
            {kind}
            {derived?.legacy ? (
              <Tooltip label="Zdolność z dawnego zapisu: podręcznik jej nie przyznaje, a nie została wykupiona.">
                <span className={s.legacy}> · z dawnego zapisu</span>
              </Tooltip>
            ) : null}
            <ManualMark
              missingGear={derived?.missingGear}
              entryId={ability.abilityId}
              lead=" · "
            />
            {named.map(({ stock }, i) =>
              stock ? (
                <Fragment key={i}>
                  {" · "}
                  {stock}
                </Fragment>
              ) : null,
            )}
          </span>
        </div>
      </header>
      {derived?.lostBy ? <LostNotice sources={derived.lostBy} /> : null}
      {derived?.closedCircle ? (
        <ClosedCircleNotice circle={derived.closedCircle} />
      ) : null}

      {derived && grows ? (
        <AdvancesLine
          derived={derived}
          index={abilityIndex}
          canEdit={noteEditable}
        />
      ) : null}
      {prose || tables ? (
        <AbilityProse
          advances={grows ? advancesOfView(derived) : undefined}
          text={prose}
          tables={tables}
          chanceBonuses={derived?.chanceBonuses}
          values={values}
          summons={ability.summons}
          actions={useActions}
          className={s.prose}
        />
      ) : text.prose || ability.quest ? null : (
        <p className={s.prose}>Brak opisu.</p>
      )}

      {useActions
        .filter((action) => !placed.has(action))
        .map((action) => (
          <ActionRow key={action.at} actions={[action]}>
            <strong>{action.at}</strong>
          </ActionRow>
        ))}

      {ability.quest ? (
        <AbilityQuest
          quest={ability.quest}
          compact={isBattle}
          summons={ability.summons}
        >
          {!quest || !ability.abilityId ? null : noteEditable ? (
            <SheetQuestTracker
              questId={ability.abilityId}
              state={quest}
              onNote={note ? undefined : () => setEditingNote(true)}
            />
          ) : (
            <QuestTracker state={quest} />
          )}
        </AbilityQuest>
      ) : null}

      <ExtraStats
        stats={isSpell ? stats.rest : text.stats}
        otherwise={derived?.otherwise}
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
      data-layout={isStrip ? "strip" : "side"}
    >
      <aside className={s.side} lang="pl">
        <SpellChance
          stat={stats.chance}
          chanceBonuses={derived?.chanceBonuses}
          changed={derived?.chanceChanged}
          otherwise={derived?.otherwise?.szansa}
          values={values}
        />
        <SideFacts
          side={stats.side}
          otherwise={derived?.otherwise}
          values={values}
        />
        {(isStrip && star) || actions.length ? (
          <div
            className={s.corner}
            data-count={actions.length + (isStrip && star ? 1 : 0)}
          >
            {isStrip ? star : null}
            {actions}
          </div>
        ) : null}
      </aside>
      <div className={s.main}>{body}</div>
    </article>
  );
}
