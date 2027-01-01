/**
 * Why: the shape of one playtest: what the app says about its own support for a race, origin, class or
 * path. `/agent-playtest` writes these files, the creation wizard reads them, and nothing else holds
 * this knowledge (no Markdown reports).
 * Use in: data/support/playtests/*.ts, domain/support, .claude/skills/agent-playtest/scripts/status.ts.
 * Keep out: game rules (packages/handbook) and anything a player could not see while playing.
 */
import type { ClassId, ClassPathId, OriginId, RaceId } from "@/types/enums";

/** What a player can pick in the wizard, by handbook id. */
export type SupportedId = RaceId | OriginId | ClassId | ClassPathId;

/**
 * `sketch`: written from reading the code, nobody played it; it never counts as tested.
 * `partial`: the run was interrupted. `done`: every step of the skill was played.
 */
export type PlaytestStatus = "sketch" | "partial" | "done";

/**
 * What a known issue is; the colour of the mark follows from it.
 * `error` (red): a wrong number, a button that does the wrong thing, or something the character has and the app does not.
 * `note` (yellow): the player has to count something and the card does not say so, or has nowhere to write it.
 * `manual` (still green): the card says clearly that the player counts it.
 */
export type IssueKind = "error" | "note" | "manual";

/** One thing the player should know before picking the option. */
export interface KnownIssue {
  /** Unique in the file; `Finding.known` points here. */
  id: string;
  /** The options it stands next to, as narrow as it is true: a class book concerns the class, not one path. */
  affects: readonly [SupportedId, ...SupportedId[]];
  kind: IssueKind;
  /** For the player: one or two short, plain sentences, no code words. */
  text: string;
}

/** What the app shows. Only this export reaches the browser. */
export interface Playtest {
  /** The origin where the race has origins, else the race. */
  race: RaceId | OriginId;
  path: ClassPathId;
  status: PlaytestStatus;
  /** RRRR-MM-DD of the last run. */
  date: string;
  /** What is true now. Delete an entry when it is fixed and checked in the app. */
  known: readonly KnownIssue[];
}

export interface Proposal {
  /** `small`: fits beside the playtest. `large`: needs a new mechanism, a save change or the owner's decision. */
  size: "small" | "large";
  /** The best solution as the player would see it, and where in the code it goes. With a choice to make: the options and the one you would take. */
  text: string;
}

export interface Finding {
  title: string;
  state: "open" | "fixed";
  /** The `KnownIssue` the player sees; none when it is not about this option (the app in general) or is fixed. */
  known?: string;
  /** Type and weight: "błąd, wysoka". */
  kind: string;
  where: string;
  /** What the app shows and what it should, with the calculation. */
  actual: string;
  /** Quote and page. */
  source?: string;
  repro?: string;
  /** What fixed it, and whether that was checked in the running app. */
  fix?: string;
  /** Open findings: what to do about it. Required in runs after 2027-01-01. */
  proposal?: Proposal;
}

/** Working notes of the run, for the agent and the developer; tree-shaken out of the app. */
export interface PlaytestNotes {
  /** `main` commit the app was played at. */
  commit: string;
  /** Every level stopped at. */
  levels: readonly number[];
  /** `abilitySchool:` ids whose abilities were all checked, so later runs can skip them. */
  books: readonly string[];
  /** Can it be played: two or three sentences. */
  summary: string;
  /** The choices needed to repeat the build. */
  build: readonly string[];
  /** Most serious first. */
  findings: readonly Finding[];
  /** How the tables below were checked and what else held true. */
  remarks: readonly string[];
  /** [name, from, cost and cooldown, handled by the app, what the player remembers] */
  abilities: readonly (readonly [string, string, string, string, string])[];
  /** [level, value, expected with the calculation, shown by the app] */
  stats: readonly (readonly [number, string, string, string])[];
  /** [level, what it gives or asks, picked, result] */
  decisions: readonly (readonly [number, string, string, string])[];
  fight: readonly string[];
  /** What the app has no place for. */
  missing: readonly string[];
  /** Ideas and impressions, no proof needed. */
  ideas: readonly string[];
  unchecked: readonly string[];
}
