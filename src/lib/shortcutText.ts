/**
 * Why: parse and highlight shortcut markers inside Warcraft RPG text blocks.
 * Use in: text-rendering components that show handbook-derived descriptions.
 * Keep out: tooltip copy and unrelated formatting logic.
 */
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";

export type AdvancedShortcutToken = "MBB" | "MBS" | "SM" | "UM";
export type ShortcutToken = Characteristic | AdvancedShortcutToken;

export type ShortcutSegment =
  | {
      type: "text";
      value: string;
    }
  | {
      type: "shortcut";
      value: ShortcutToken;
    }
  | {
      type: "fraction-shortcut";
      value: string;
      token: ShortcutToken;
      numerator: number;
      denominator: number;
    };

const ADVANCED_SHORTCUTS: readonly AdvancedShortcutToken[] = [
  "MBB",
  "MBS",
  "SM",
  "UM",
];
const ALL_SHORTCUTS = [...CHARACTERISTICS, ...ADVANCED_SHORTCUTS] as const;

const TOKEN_GROUP = ALL_SHORTCUTS.join("|");
const SEGMENT_PATTERN = new RegExp(
  `(\\d+)\\s*\\/\\s*(\\d+)\\s*(${TOKEN_GROUP})\\b|\\b(${TOKEN_GROUP})\\b`,
  "g",
);

export const isShortcutToken = (value: string): value is ShortcutToken =>
  (ALL_SHORTCUTS as readonly string[]).includes(value);

export const isAdvancedShortcutToken = (
  value: string,
): value is AdvancedShortcutToken =>
  (ADVANCED_SHORTCUTS as readonly string[]).includes(value);

export const splitShortcutText = (input: string): ShortcutSegment[] => {
  const segments: ShortcutSegment[] = [];
  let cursor = 0;

  for (const match of input.matchAll(SEGMENT_PATTERN)) {
    const index = match.index ?? 0;
    const fullMatch = match[0];

    if (index > cursor) {
      segments.push({
        type: "text",
        value: input.slice(cursor, index),
      });
    }

    if (match[1] && match[2] && match[3] && isShortcutToken(match[3])) {
      segments.push({
        type: "fraction-shortcut",
        value: fullMatch,
        token: match[3],
        numerator: Number.parseInt(match[1], 10),
        denominator: Number.parseInt(match[2], 10),
      });
    } else if (match[4] && isShortcutToken(match[4])) {
      segments.push({
        type: "shortcut",
        value: match[4],
      });
    } else {
      segments.push({
        type: "text",
        value: fullMatch,
      });
    }

    cursor = index + fullMatch.length;
  }

  if (cursor < input.length) {
    segments.push({
      type: "text",
      value: input.slice(cursor),
    });
  }

  return segments;
};

export const ADVANCED_SHORTCUT_NAMES: Record<AdvancedShortcutToken, string> = {
  MBB: "Mistrzostwo Broni Białej (MBB)",
  MBS: "Mistrzostwo Broni Strzeleckiej (MBS)",
  SM: "Sztuka Magiczna (SM)",
  UM: "Umiejętności Magiczne (UM)",
};
