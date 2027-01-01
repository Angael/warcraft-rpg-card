import { cleanup, render, screen } from "@testing-library/react";
// @vitest-environment happy-dom
import { RENEWAL_RULES } from "@wrpg/campaign";
import {
  CHARGE_RULES,
  type ChargeRule,
  HANDBOOK_ENTRIES,
  HANDBOOK_GRANTS,
} from "@wrpg/handbook";
import { afterEach, expect, it } from "vitest";
import { ManualMark } from "./ManualMark";
import { MANUAL_ENTRIES } from "./manualEntries";

afterEach(cleanup);

it("marks only entries the handbook has, and says which part when the app counts the rest", () => {
  const known = new Set<string>([...HANDBOOK_ENTRIES].map(({ id }) => id));
  // Counted: a grant on the sheet, or a rule of the turn ("…#option" is one picked option).
  const counted = new Set([
    ...Object.keys(HANDBOOK_GRANTS.grants),
    ...Object.values(CHARGE_RULES).flatMap(({ from }) => from),
    ...RENEWAL_RULES.map(({ id }) => id.split("#")[0]!),
  ]);
  // Entries that feed or read another entry's charges name what is left to do too.
  for (const { gains = [] } of Object.values<ChargeRule>(CHARGE_RULES))
    for (const { owner } of gains) if (owner) counted.add(owner);
  for (const [id, { part, onBar }] of Object.entries(MANUAL_ENTRIES)) {
    expect(known.has(id), id).toBe(true);
    // What goes on a bar names the bar, whether or not the entry has more to count.
    expect(Boolean(part), id).toBe(onBar || counted.has(id));
  }
});

it("is silent for an ability the app has no gap in", () => {
  const { container } = render(
    <ManualMark entryId="ability:mistrzostwo_cieni:mroczne_serce" lead=" · " />,
  );
  expect(container.textContent).toBe("");
  render(<ManualMark entryId="ability:cien:forma_cienia" />);
  expect(screen.getByText("Forma Pustki: liczysz samodzielnie")).toBeTruthy();
});
