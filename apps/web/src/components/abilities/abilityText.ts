/**
 * Why: an ability's text on the sheet is prose plus stats. v1 catalog descriptions print the stats
 * as lines inside the prose ("Koszt: 1 Energii", "Można użyć raz na 4 tury."), which go stale as
 * soon as a talent or path changes them. This splits them out so the card shows each stat once,
 * with the engine's effective value (#35) and a mark on what the rules changed.
 * Use in: AbilityCard (catalog abilities). A custom ability's text is the player's own: not split.
 * Keep out: React, rule data (the changes come from ./derivedAbilityView.ts).
 */
import {
  type DerivedAbilityView,
  MECHANIC_LABELS,
  type MechanicField,
  type MechanicStat,
} from "@/components/abilities/derivedAbilityView";

export interface AbilityTextStat {
  key: string;
  label: string;
  value: string;
  /** The whole value, when `value` is only its lead (side column). */
  full?: string;
  /** The rules changed it: the handbook value and the sources. */
  changed?: MechanicStat["changed"];
}

export interface AbilityTextView {
  prose: string;
  stats: AbilityTextStat[];
}

/**
 * "Czas rzucania: 1 tura", "Zasięg (aktywacja): dotyk": a capitalised label of up to four words
 * (optionally with a short qualifier in parentheses), then the value.
 */
const STAT_LINE =
  /^(\p{Lu}[\p{L}]*(?: [\p{L}/]+){0,3}(?: \([^()\n]{1,30}\))?):[ \t]+(\S.*)$/u;

/** Labels that are a stat even on a line of their own ("Typ: pasywna" closing the text). */
const KNOWN_STAT_LABEL =
  /^(?:typ|czas rzucania|koszt|szansa|zasięg|odnowienie|obrażenia|leczenie|wartość)\b/iu;

/** "(Zdolności) można użyć (maksymalnie) raz na 4 tury." — the handbook's cooldown sentence (src/mechanics.ts reads it too). */
const COOLDOWN_SENTENCE =
  /(^|[.!?][ \t]+|\n)((?:(?:Zdolności |Tej zdolności |Efektu )?[Mm]ożna (?:go |jej |ich |tej zdolności )?użyć )(?:maksymalnie |nie częściej niż )?(?:1 )?(raz na [^.\n]+)\.)[ \t]*/u;

/**
 * A cost paid again while the ability lasts: "6 Energii + 3 Energii za każdą turę podtrzymania",
 * "5 Energii (aktywacja)/ 2 Energii (podtrzymywanie)". A second cost without such words is another
 * way to pay, or simply one more resource.
 */
const REPEATED_COST =
  /^(.+?)\s*(?:\+|\/|\soraz\s)\s*(\d+\s+(?:Punkt\p{L}*\s+)?\p{L}+(?:\s+\p{Lu}\p{L}+)?\s+\(?(?:za każd|na początku|w początku|podtrzym).*)$/u;

/** The first cost and the repeated one ("6 Energii", "3 Energii za każdą turę…"). */
export const splitRepeatedCost = (
  value: string,
): { first: string; again: string } | undefined => {
  const match = REPEATED_COST.exec(value.trim());
  if (!match) return undefined;
  return {
    first: match[1]!.replace(/\s*\((?:aktywacja|otwarcie)\)/gu, "").trim(),
    again: match[2]!,
  };
};

const FIELD_BY_LABEL = new Map<string, MechanicField>(
  Object.entries(MECHANIC_LABELS).map(([field, label]) => [
    label.toLowerCase(),
    field as MechanicField,
  ]),
);

/** The text only repeats the title ("+3 AGY", "„Mobilność”"): nothing to print under it. */
export const repeatsName = (prose: string, name: string) => {
  const plain = (text: string) =>
    text
      .replace(/[„”".]/g, "")
      .trim()
      .toLocaleLowerCase("pl");
  return plain(prose) === plain(name);
};

/**
 * Prose and stat lines of a description. A stat block is two or more stat lines in a row, or one
 * line with a known stat label: a lone "Aktywna: …" line is prose.
 */
export const splitAbilityText = (
  description: string,
): { prose: string; stats: { label: string; value: string }[] } => {
  const lines = description.split("\n");
  const matches = lines.map((line) => STAT_LINE.exec(line.trim()));
  const isStat = matches.map(Boolean);
  const inBlock = matches.map(
    (match, i) =>
      Boolean(match) &&
      (isStat[i - 1] === true ||
        isStat[i + 1] === true ||
        KNOWN_STAT_LABEL.test(match![1]!)),
  );
  const stats: { label: string; value: string }[] = [];
  const prose: string[] = [];
  lines.forEach((line, i) => {
    const match = inBlock[i] ? STAT_LINE.exec(line.trim()) : null;
    if (match) stats.push({ label: match[1]!, value: match[2]!.trim() });
    else prose.push(line);
  });
  return {
    prose: prose
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
    stats,
  };
};

/**
 * What the card shows: the transformation's prose (else the catalog prose) and one row per stat,
 * the engine's value where a modification changed it. With the engine's view, a cooldown is
 * always an "Odnowienie" row, and its sentence leaves the prose.
 */
export const abilityTextView = (
  description: string,
  derived?: DerivedAbilityView,
): AbilityTextView => {
  const split = splitAbilityText(description);
  let prose = derived?.text ?? split.prose;
  const engine = new Map(
    (derived?.stats ?? []).flatMap((stat) =>
      stat.field === "value" ? [] : [[stat.field, stat] as const],
    ),
  );
  const values = new Map(
    (derived?.stats ?? []).flatMap((stat) =>
      stat.field === "value" ? [[stat.label.toLowerCase(), stat] as const] : [],
    ),
  );

  const stats: AbilityTextStat[] = split.stats.map((stat, index) => {
    const field = FIELD_BY_LABEL.get(stat.label.toLowerCase());
    const known = field
      ? engine.get(field)
      : values.get(stat.label.toLowerCase());
    if (known && field) engine.delete(field);
    // The engine computes only the first payment; the repeated one stays as printed.
    const again =
      field === "cost" ? splitRepeatedCost(stat.value)?.again : undefined;
    return {
      key: `${stat.label}-${index}`,
      label: stat.label,
      // Unchanged: the handbook's own wording (it can say more than the engine's number).
      ...(known?.changed
        ? {
            value: again ? `${known.value} + ${again}` : known.value,
            changed: {
              ...known.changed,
              was: again ? stat.value : (known.changed.was ?? stat.value),
            },
          }
        : { value: stat.value }),
    };
  });

  const cooldown = engine.get("cooldown");
  if (cooldown) {
    const match = COOLDOWN_SENTENCE.exec(prose);
    if (match) {
      prose = (
        prose.slice(0, match.index + match[1]!.length) +
        prose.slice(match.index + match[0].length)
      )
        .replace(/[ \t]+\n/g, "\n")
        .trim();
    }
    // Always a row: a limit worded another way stays in the prose too.
    engine.delete("cooldown");
    const was = match?.[3];
    const row: AbilityTextStat = {
      key: "cooldown",
      label: cooldown.label,
      value: cooldown.changed ? cooldown.value : (was ?? cooldown.value),
      ...(cooldown.changed
        ? {
            changed: {
              ...cooldown.changed,
              ...(was || cooldown.changed.was
                ? { was: was ?? cooldown.changed.was }
                : {}),
            },
          }
        : {}),
    };
    // Right after the cost / cast time, where a reader looks for it.
    let after = -1;
    stats.forEach((stat, index) => {
      if (["koszt", "czas rzucania"].includes(stat.label.toLowerCase()))
        after = index;
    });
    stats.splice(after + 1, 0, row);
  }

  // A stat the rules changed but the text never printed (e.g. a cooldown added by a talent).
  for (const stat of engine.values()) {
    if (!stat.changed) continue;
    stats.push({
      key: stat.field,
      label: stat.label,
      value: stat.value,
      changed: stat.changed,
    });
  }

  return { prose, stats };
};
