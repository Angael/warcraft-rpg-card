// @vitest-environment happy-dom
/**
 * Why: a player must never pick or own something the sheet doesn't explain (a quest talent was once a
 * bare name, then a "Brak opisu." card). Renders every path option and talent as a choice, and every
 * handbook ability as an owned card. The data side is packages/handbook/scripts/describes-itself.ts.
 */
import { AbilityCard } from "@/components/abilities/AbilityCard";
import {
  handbookAbility,
  handbookAbilityIds,
  resolveAbility,
} from "@/domain/abilities/handbookAbilities";
import { listsAsAbility } from "@/domain/engine/progression";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PathOptionCard } from "./PathOptionCard";

const ids = handbookAbilityIds();
const choices = ids.filter((id) => !id.startsWith("ability:"));

const visible = (node: React.ReactElement) => {
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(node);
  return root.textContent ?? "";
};

const card = (id: string) =>
  visible(
    <AbilityCard
      abilityIndex={-1}
      ability={resolveAbility({ abilityId: id, bought: false })}
      readOnly
    />,
  );

/** One-line options are their own rule ("+10 Szaleństwa"); the handbook check tells them from titles. */
const ONE_LINE_RULE =
  /\d|\b(?:otrzymuj|zyskuj|trac[iy]|zwiększ|zmniejsz|podnosi)/iu;

describe("every choice says what it gives", () => {
  it("has choices to check", () => {
    expect(choices.length).toBeGreaterThan(1500);
  });

  it("shows more than a title for every path option and talent", () => {
    const bare = choices.filter((id) => {
      const name = handbookAbility(id)?.name ?? "";
      const rest = visible(<PathOptionCard entryId={id} />).replace(name, "");
      return !rest.trim() && !ONE_LINE_RULE.test(name);
    });
    expect(bare).toEqual([]);
  });

  it("shows the task and reward of every quest", () => {
    const quests = ids.filter((id) => handbookAbility(id)?.quest);
    expect(quests.length).toBeGreaterThan(20);
    for (const id of quests) {
      const { task, reward } = handbookAbility(id)!.quest!;
      for (const text of [visible(<PathOptionCard entryId={id} />), card(id)]) {
        expect(text, id).toContain(task);
        expect(text, id).toContain(reward);
      }
    }
  });

  it("never shows an owned handbook ability without a description", () => {
    const empty = ids
      .filter((id) => id.startsWith("ability:") || listsAsAbility(id))
      .filter((id) => card(id).includes("Brak opisu."));
    expect(empty).toEqual([]);
  });
});
