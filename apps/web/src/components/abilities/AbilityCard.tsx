/**
 * Why: one owned ability on the sheet. An ability with a roll or core stats is a spell card: a side
 * column with the success chance (orange percentage, its calculation on hover) and the core stats
 * in a fixed order (one row per cost resource, cast time, cooldown, range); the rule text (a
 * transformation's own text when a path replaced it), the other stats, one line per changing
 * source and the player's note on the right. A passive without stats is a frameless inscription.
 * A catalog ability is never edited, only annotated; a custom one has an editor.
 * In the battle view an ability with a known cost gets "Użyj", which pays the cost from the
 * character's pools (domain/character/abilityCost.ts), Triumf included.
 * Use in: AbilityList (manage and battle views).
 */
import { AbilityModifications } from "@/components/abilities/AbilityModifications";
import { AbilityNote } from "@/components/abilities/AbilityNote";
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import {
  type CostPart,
  RESOURCE_TONE,
  type ResourceKey,
  SIDE_FIELDS,
  type SideField,
  hasSpellStats,
  isEmptyValue,
  splitCost,
  splitSpellStats,
  withRangeUnit,
} from "@/components/abilities/abilitySpellStats";
import {
  type AbilityTextStat,
  abilityTextView,
} from "@/components/abilities/abilityText";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";
import {
  FormulaBreakdown,
  FormulaText,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import type { ResolvedAbility } from "@/domain/abilities/handbookAbilities";
import { planAbilityCost } from "@/domain/character/abilityCost";
import {
  type ChanceBonus,
  type FormulaSegment,
  type FormulaValues,
  resolveChance,
  resolveFormulas,
} from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Button, Group, IconButton, Tooltip, cx } from "@/ui";
import type { ResourceCost } from "@wrpg/handbook";
import {
  Crosshair,
  Droplet,
  Edit3,
  Flame,
  Footprints,
  Gem,
  Hand,
  Heart,
  Hourglass,
  Leaf,
  type LucideIcon,
  Pencil,
  Play,
  RotateCcw,
  StickyNote,
  Trash2,
  Trophy,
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
}

const FIELD_ICONS: Record<Exclude<SideField, "cost">, LucideIcon> = {
  castTime: Hourglass,
  cooldown: RotateCcw,
  range: Crosshair,
};

const RESOURCE_ICONS: Record<ResourceKey, LucideIcon> = {
  energy: Droplet,
  stamina: Footprints,
  preparation: Hand,
  rage: Flame,
  health: Heart,
  triumph: Trophy,
  other: Gem,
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

function ChangedNote({ stat }: { stat?: AbilityTextStat }) {
  if (!stat?.changed) return null;
  return (
    <p className={s.hintChanged}>
      Zmienione: {stat.changed.sources.join(", ")}
      {stat.changed.was ? ` (w podręczniku: ${stat.changed.was})` : ""}
    </p>
  );
}

/** Success chance as an orange percentage; hover shows how it is built. "Pewne" shows nothing. */
function SpellChance({
  stat,
  chanceBonuses,
  values,
}: {
  stat?: AbilityTextStat;
  chanceBonuses?: readonly ChanceBonus[];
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
    <Tooltip
      kicker="Szansa na sukces"
      {...(seg
        ? { content: <FormulaBreakdown segment={seg} /> }
        : { title: raw })}
    >
      <span className={cx(s.chance, !isNumber && s.chanceText)}>
        {number}
        {isNumber ? <small>%</small> : null}
      </span>
    </Tooltip>
  );
}

function FactTooltip({
  label,
  value,
  formulas,
  stat,
  children,
}: {
  label: string;
  value: string;
  formulas: Formula[];
  stat?: AbilityTextStat;
  children: ReactNode;
}) {
  return (
    <Tooltip
      kicker={label}
      content={
        <div className={s.hint}>
          <strong className={s.hintValue}>{value}</strong>
          {formulas.map((formula, i) => (
            <FormulaBreakdown key={i} segment={formula} />
          ))}
          <ChangedNote stat={stat} />
        </div>
      }
    >
      {children}
    </Tooltip>
  );
}

function CostRow({
  part,
  stat,
  values,
}: {
  part: CostPart;
  stat?: AbilityTextStat;
  values: FormulaValues | null;
}) {
  const Icon = RESOURCE_ICONS[part.resource];
  const full = resolvePlain(part.text, values);
  const shown = part.amount
    ? resolvePlain(part.amount, values).text
    : full.text;
  return (
    <FactTooltip
      label="Koszt zdolności"
      value={full.text}
      formulas={full.formulas}
      stat={stat}
    >
      <div
        className={s.fact}
        data-tone={RESOURCE_TONE[part.resource]}
        data-changed={stat?.changed ? true : undefined}
      >
        <Icon size={13} aria-hidden />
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
              stat={stat}
              values={values}
            />
          ));
        const Icon = field === "cost" ? Droplet : FIELD_ICONS[field];
        const raw = stat
          ? field === "range"
            ? withRangeUnit(stat.value)
            : stat.value
          : "";
        const { text, formulas } = resolvePlain(raw, values);
        // "raz na 5 tur" fits the column as "5 tur"; the tooltip keeps the full wording.
        const shown =
          field === "cooldown" ? text.replace(/^raz na (?=\d)/, "") : text;
        return [
          <FactTooltip
            key={field}
            label={label}
            value={empty ? "brak" : text}
            formulas={formulas}
            stat={stat}
          >
            <div
              className={s.fact}
              data-empty={empty || undefined}
              data-changed={stat?.changed ? true : undefined}
            >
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

/** Battle view: pays the ability's effective cost from the character's pools. */
function UseAbilityButton({ cost }: { cost: readonly ResourceCost[] }) {
  const resources = useCharacterStore((state) => state.character.resources);
  const payAbilityCost = useCharacterStore((state) => state.payAbilityCost);
  const classResource = useDerivedCharacter().resources.classResource;
  const plan = planAbilityCost(resources, classResource, cost);
  const hint = (
    <div className={s.hint}>
      <strong className={s.hintValue}>
        {plan.payable ? "Użyj: pobierze koszt" : "Za mało zasobów"}
      </strong>
      {plan.lines.map((line) => (
        <p key={line.resource}>
          {line.pool
            ? `${line.poolName}: −${line.amount} (masz ${line.available})`
            : `${line.amount} pkt zasobu, którego postać nie śledzi`}
        </p>
      ))}
    </div>
  );
  return (
    <Tooltip content={hint}>
      {/* A disabled button fires no pointer events: the span keeps the tooltip. */}
      <span className={s.use}>
        <Button
          size="compact-xs"
          variant="light"
          fullWidth
          disabled={!plan.payable}
          leftSection={<Play size={12} aria-hidden />}
          onClick={() => payAbilityCost(cost)}
        >
          Użyj
        </Button>
      </span>
    </Tooltip>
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
              renderText={renderDamageTags}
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

  const subtitle = [
    stats.type?.value ?? (ability.isPassive ? undefined : "aktywna"),
    ability.isPassive ? "pasywna" : undefined,
  ]
    .filter(Boolean)
    .join(" · ");

  const body = (
    <>
      <header className={s.head}>
        <div className={s.titleBlock}>
          <h4 className={s.name}>
            {ability.name || "Nowa zdolność"}
            {isCustom ? (
              <Tooltip label="Zdolność własna (spoza podręcznika)">
                <Pencil size={13} className={s.mark} />
              </Tooltip>
            ) : null}
          </h4>
          <span className={s.sub}>
            {subtitle}
            {derived?.legacy ? (
              <Tooltip label="Zdolność z dawnego zapisu: podręcznik jej nie przyznaje, a nie została wykupiona.">
                <span className={s.legacy}> · z dawnego zapisu</span>
              </Tooltip>
            ) : null}
          </span>
        </div>
        {actions.length ? <Group gap={2}>{actions}</Group> : null}
      </header>

      <p className={s.prose}>
        {text.prose ? (
          <FormulaText
            text={text.prose}
            chanceBonuses={derived?.chanceBonuses}
            values={values}
            renderText={renderDamageTags}
          />
        ) : (
          "Brak opisu."
        )}
      </p>

      <ExtraStats
        stats={isSpell ? stats.rest : text.stats}
        values={values}
        chanceBonuses={derived?.chanceBonuses}
      />

      {derived ? (
        <AbilityModifications
          modifications={derived.modifications}
          compact={isBattle}
        />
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
        <Leaf size={15} className={s.leaf} aria-hidden />
        <div className={s.main}>{body}</div>
      </article>
    );

  return (
    <article className={cx(s.card, isBattle && s.battle)}>
      <aside className={s.side}>
        <SpellChance
          stat={stats.chance}
          chanceBonuses={derived?.chanceBonuses}
          values={values}
        />
        <SideFacts side={stats.side} values={values} />
        {isBattle && derived?.cost ? (
          <UseAbilityButton cost={derived.cost} />
        ) : null}
      </aside>
      <div className={s.main}>{body}</div>
    </article>
  );
}
