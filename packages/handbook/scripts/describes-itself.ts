/**
 * Why: every ability, talent and path option must say what it does. An entry that is only a title
 * ("Mobilność"), a list header taken for an option ("Wybierz 1 z poniższych:"), an extraction
 * placeholder ("Opt 4") or a quest without a task or reward leaves the player choosing blind.
 * Use in: validate.ts (errors, so CI fails) and describes-itself.test.ts.
 * Fix a failure in the content, not by widening these rules.
 */
import type { Grant } from "../src/grants.ts";
import { stripLinks } from "../src/links.ts";
import type { HandbookEntry } from "../src/types.ts";

/** Letters and digits only, without an activation marker: „Mobilność (pasywna)” → "mobilność". */
const bare = (text: string) =>
  stripLinks(text)
    .toLowerCase()
    .replace(/\((?:aktywna|pasywna|zadanie)(?:\/\p{L}+)*\)/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const PLACEHOLDER_NAME = /^opt(?:ion|cja)?[ _]?\d+$/iu;
const LIST_HEADER =
  /^(?:wybierz|otrzymujesz) (?:\d+|jeden|jedną) .*poniższych/iu;
/** A path option may be one line that is its own rule ("+10 Szaleństwa", "Tracisz dostęp do…"). */
const STATES_EFFECT =
  /\d|\b(?:otrzymuj|zyskuj|trac[iy]|zwiększ|zmniejsz|podnosi)/iu;

export function selfDescriptionIssues(
  entry: HandbookEntry,
  grants: readonly Grant[] = [],
): string[] {
  if (
    entry.kind !== "ability" &&
    entry.kind !== "talent" &&
    entry.kind !== "pathOption"
  )
    return [];
  const issues: string[] = [];
  const text = bare(entry.text);
  const ownText = text !== "" && text !== bare(entry.name);

  if (!bare(entry.name) || PLACEHOLDER_NAME.test(entry.name.trim()))
    issues.push(`placeholder-name: "${entry.name}" is not the handbook name`);
  if (LIST_HEADER.test(entry.name.trim()))
    issues.push(
      `list-header: "${entry.name}" introduces the options; put it in the path level's text`,
    );
  if (
    entry.quest
      ? !entry.quest.task.trim() || !entry.quest.reward.trim()
      : // Prose alone is fine: it introduces a series of quests ("Doświadczenie Polowe").
        entry.activation?.includes("zadanie") && !ownText
  )
    issues.push("empty-quest: a quest needs its task and reward");
  if (
    !ownText &&
    !entry.quest &&
    !entry.activation?.includes("zadanie") &&
    !Object.values(entry.fields ?? {}).some((value) => value.trim()) &&
    !grants.length &&
    !(entry.kind === "pathOption" && STATES_EFFECT.test(entry.name))
  )
    issues.push(
      "no-description: only a name; add its text, quest, stats or grants",
    );
  return issues;
}
