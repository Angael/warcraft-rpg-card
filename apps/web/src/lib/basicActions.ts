/**
 * Why: turn time and cost of the basic combat actions (Ruch, Szarża, Bieg, Skok, attack, shot); the handbook gives them only in prose, so each sentence is checked in handbookRules.test.ts.
 * Use in: BasicActionsTile (battle tab), used through the same flow as abilities (`useAbilityUse`).
 * Keep out: distances (the engine's `movement`), class abilities, rule text (read from the handbook).
 */
import type { ResourceCost } from "@wrpg/handbook";

export interface BasicAction {
  /** Campaign key (`useAbility`), never renamed. */
  key: `action:${string}`;
  name: string;
  /** Turn time. */
  turns: number;
  cost: ResourceCost[];
  /** The handbook entry with its rule, and where in its text this action's part starts and ends. */
  ruleId: string;
  excerpt: [from: string, until?: string];
  /** Which of the character's movement distances it covers. */
  distance?: "movement" | "charge" | "run";
}

const MOVEMENT = "keyword:ruch";

export const BASIC_ACTIONS: readonly BasicAction[] = [
  {
    key: "action:atak",
    name: "Atak podstawowy",
    // "Akcja „Atak podstawowy” zajmuje 0,5 tury"
    turns: 0.5,
    cost: [],
    ruleId: "keyword:atak_podstawowy",
    excerpt: ["Akcja „Atak podstawowy”", "Atak podstawowy bez broni"],
  },
  {
    key: "action:strzal",
    name: "Strzał podstawowy",
    // "Akcja „Strzał podstawowy” zajmuje 0,5 tury."
    turns: 0.5,
    cost: [],
    ruleId: "keyword:strzal_podstawowy",
    excerpt: ["Akcja „Strzał podstawowy”", "Niepowodzenie"],
  },
  {
    key: "action:ruch",
    name: "Ruch",
    // "Akcja „Ruch” zajmuje 0,5 tury."
    turns: 0.5,
    cost: [],
    ruleId: MOVEMENT,
    excerpt: ["Akcja „Ruch”", "Akcja „Szarża”"],
    distance: "movement",
  },
  {
    key: "action:szarza",
    name: "Szarża",
    // "Akcja „Szarża” zajmuję 1 turę. … Zużywa 1 Kondycji."
    turns: 1,
    cost: [{ resource: "stamina", amount: 1 }],
    ruleId: MOVEMENT,
    excerpt: ["Akcja „Szarża”", "Akcja „Bieg”"],
    distance: "charge",
  },
  {
    key: "action:bieg",
    name: "Bieg",
    // "Akcja „Bieg” zajmuję 1 turę. … Zużywa 1 Kondycji."
    turns: 1,
    cost: [{ resource: "stamina", amount: 1 }],
    ruleId: MOVEMENT,
    excerpt: ["Akcja „Bieg”", "Akcja „Skok”"],
    distance: "run",
  },
  {
    key: "action:skok",
    name: "Skok",
    // "Akcja „Skok” zajmuje 0,5 tury i zużywa 2 Kondycji."
    turns: 0.5,
    cost: [{ resource: "stamina", amount: 2 }],
    ruleId: MOVEMENT,
    excerpt: ["Akcja „Skok”", "„Skok w dal” ma"],
  },
];
