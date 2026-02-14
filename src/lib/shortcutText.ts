import { CHARACTERISTICS, type Characteristic } from "@/types/enums";

export type AdvancedShortcutToken = "MBB" | "MBS" | "SM";
export type ShortcutToken = Characteristic | AdvancedShortcutToken;

export interface ShortcutSegment {
  type: "text" | "shortcut";
  value: string;
}

const ADVANCED_SHORTCUTS: readonly AdvancedShortcutToken[] = [
  "MBB",
  "MBS",
  "SM",
];
const ALL_SHORTCUTS = [...CHARACTERISTICS, ...ADVANCED_SHORTCUTS] as const;

const SHORTCUT_PATTERN = new RegExp(`\\b(${ALL_SHORTCUTS.join("|")})\\b`, "g");

export const isShortcutToken = (value: string): value is ShortcutToken =>
  (ALL_SHORTCUTS as readonly string[]).includes(value);

export const isAdvancedShortcutToken = (
  value: string,
): value is AdvancedShortcutToken =>
  (ADVANCED_SHORTCUTS as readonly string[]).includes(value);

export const splitShortcutText = (input: string): ShortcutSegment[] => {
  const segments: ShortcutSegment[] = [];
  let cursor = 0;

  for (const match of input.matchAll(SHORTCUT_PATTERN)) {
    const index = match.index ?? 0;
    const token = match[0];

    if (index > cursor) {
      segments.push({
        type: "text",
        value: input.slice(cursor, index),
      });
    }

    segments.push({
      type: "shortcut",
      value: token,
    });

    cursor = index + token.length;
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
};
