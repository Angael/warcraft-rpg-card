/**
 * Why: the statuses a GM gives most often, taken from the handbook's keywords, and how a status is written
 * out in Polish.
 * Use in: StatusPopover (quick picks and their filter), StatusMark and FightPanel.
 * Keep out: counting turns (packages/campaign).
 */
import type { CampaignStatus, StatusTone } from "@wrpg/campaign";
import { HANDBOOK_ENTRIES, stripLinks } from "@wrpg/handbook";

const keyword = (id: string | undefined) =>
  id ? HANDBOOK_ENTRIES.find((entry) => entry.id === id) : undefined;

/** "Ogłuszenie (X)" is "Ogłuszenie" on a character. */
const bareName = (name: string) => name.replace(/\s*\(.*\)$/, "");

export interface StatusPreset {
  keywordId: string;
  name: string;
  turns: number | null;
  tone: StatusTone;
}

export const STATUS_PRESETS: StatusPreset[] = (
  [
    ["keyword:ogluszenie_x", 1, "danger"],
    ["keyword:spetanie", 1, "danger"],
    ["keyword:spowolnienie_x_y", 2, "warning"],
    ["keyword:wyciszenie_x", 1, "danger"],
    ["keyword:strach_x", 1, "danger"],
    ["keyword:uspienie_x", null, "danger"],
    ["keyword:prowokacja_x", 1, "warning"],
    ["keyword:powalenie", null, "warning"],
    ["keyword:obrazenia_w_czasie_x", 3, "danger"],
    ["keyword:klatwa_x", null, "magic"],
    ["keyword:oslona", null, "success"],
    ["keyword:ochrona_x", null, "success"],
  ] as const
).flatMap(([keywordId, turns, tone]) => {
  const entry = keyword(keywordId);
  return entry ? [{ keywordId, name: bareName(entry.name), turns, tone }] : [];
});

/** Lower case, no diacritics ("Ł" counts as "l"), so "oglu" finds "Ogłuszenie". */
const fold = (text: string) =>
  text
    .toLocaleLowerCase("pl")
    .replaceAll("ł", "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

/** 0: starts with the query, 1: contains it, 2 + gaps: its letters in order; null: no match. */
const matchScore = (name: string, query: string): number | null => {
  const at = name.indexOf(query);
  if (at === 0) return 0;
  if (at > 0) return 1;
  let from = 0;
  let gaps = 0;
  for (const letter of query) {
    const found = name.indexOf(letter, from);
    if (found < 0) return null;
    gaps += found - from;
    from = found + 1;
  }
  return 2 + gaps;
};

const byName = (a: StatusPreset, b: StatusPreset) =>
  a.name.localeCompare(b.name, "pl");

/** The quick picks that fit what the GM typed, best first; all of them, alphabetically, for nothing typed. */
export const matchPresets = (query: string): StatusPreset[] => {
  const folded = fold(query.trim());
  if (!folded) return [...STATUS_PRESETS].sort(byName);
  return STATUS_PRESETS.flatMap((preset) => {
    const score = matchScore(fold(preset.name), folded);
    return score === null ? [] : [{ preset, score }];
  })
    .sort((a, b) => a.score - b.score || byName(a.preset, b.preset))
    .map(({ preset }) => preset);
};

/** Same name as a quick pick, whatever the case and diacritics. */
export const isPresetName = (name: string) =>
  STATUS_PRESETS.some((preset) => fold(preset.name) === fold(name.trim()));

/** The handbook rule behind a status, as plain text. */
export const statusRule = (status: Pick<CampaignStatus, "keywordId">) => {
  const text = keyword(status.keywordId)?.text;
  return text ? stripLinks(text) : undefined;
};

/** 1 tura, 2 tury, 5 tur, 12 tur, 22 tury. */
export const turnsLabel = (turns: number) => {
  const tens = turns % 100;
  if (turns === 1) return "1 tura";
  return turns % 10 >= 2 && turns % 10 <= 4 && (tens < 12 || tens > 14)
    ? `${turns} tury`
    : `${turns} tur`;
};

/**
 * How far a timed status has gone: "0/2 tur" when given, "1/2 tur" after the holder's turn, so the GM sees
 * when it ends. A status from before `total` existed shows only what is left. Null = until removed.
 */
export const statusProgress = (
  status: Pick<CampaignStatus, "turns" | "total">,
) =>
  status.turns === null
    ? null
    : status.total
      ? `${status.total - status.turns}/${status.total} tur`
      : turnsLabel(status.turns);
