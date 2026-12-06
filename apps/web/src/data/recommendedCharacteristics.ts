/**
 * Why: the suggested split of the starting characteristic pool per class. App data, not a rule: the
 * handbook only prints the pool. Based on the class bonuses, starting weapon skills and the BUM table (p. 518).
 * Use in: the creation wizard's characteristics step, through domain/character/creation.ts.
 */
import type { Characteristic, ClassId } from "@/types/enums";

/** Most to least important; the values handed out are 24, 22, 22, 20, 20, 18, 18, 16, 14. */
export const CLASS_CHARACTERISTIC_PRIORITY: Partial<
  Record<ClassId, readonly Characteristic[]>
> = {
  "class:wojownik": [
    "WS",
    "STR",
    "STA",
    "AGY",
    "CHA",
    "SPT",
    "PER",
    "INT",
    "BS",
  ],
  "class:paladyn": [
    "WS",
    "SPT",
    "CHA",
    "STA",
    "STR",
    "AGY",
    "PER",
    "INT",
    "BS",
  ],
  "class:lowca": ["BS", "AGY", "PER", "SPT", "STA", "WS", "CHA", "STR", "INT"],
  "class:lotr": ["WS", "AGY", "PER", "SPT", "STA", "INT", "CHA", "STR", "BS"],
  "class:kaplan": ["SPT", "CHA", "STA", "PER", "INT", "AGY", "WS", "BS", "STR"],
  "class:mnich": ["WS", "SPT", "AGY", "STA", "STR", "PER", "CHA", "INT", "BS"],
  "class:druid": ["SPT", "STA", "AGY", "WS", "PER", "STR", "INT", "CHA", "BS"],
  "class:szaman": ["SPT", "INT", "WS", "STA", "STR", "AGY", "PER", "CHA", "BS"],
  "class:czarnoksieznik": [
    "SPT",
    "INT",
    "STA",
    "CHA",
    "PER",
    "AGY",
    "WS",
    "BS",
    "STR",
  ],
  "class:mag": ["INT", "SPT", "STA", "PER", "AGY", "CHA", "WS", "BS", "STR"],
  "class:majster": [
    "BS",
    "INT",
    "AGY",
    "PER",
    "STA",
    "SPT",
    "WS",
    "CHA",
    "STR",
  ],
};
