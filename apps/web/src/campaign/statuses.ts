/**
 * Why: the statuses a GM gives most often, taken from the handbook's keywords, and how a status is written
 * out in Polish.
 * Use in: StatusDialog (quick picks), StatusMark and CombatStrip.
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
