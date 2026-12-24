import { cleanup, render, screen } from "@testing-library/react";
// @vitest-environment happy-dom
import { RENEWAL_RULES } from "@wrpg/campaign";
import { HANDBOOK_ENTRIES, HANDBOOK_GRANTS } from "@wrpg/handbook";
import { afterEach, expect, it } from "vitest";
import { ManualMark } from "./ManualMark";
import { MANUAL_ENTRIES } from "./manualEntries";

afterEach(cleanup);

it("marks only entries the handbook has, and says which part when the app counts the rest", () => {
  const known = new Set<string>([...HANDBOOK_ENTRIES].map(({ id }) => id));
  // Counted: a grant on the sheet, or a rule of the turn ("…#option" is one picked option).
  const counted = new Set([
    ...Object.keys(HANDBOOK_GRANTS.grants),
    ...RENEWAL_RULES.map(({ id }) => id.split("#")[0]!),
  ]);
  for (const [id, { part }] of Object.entries(MANUAL_ENTRIES)) {
    expect(known.has(id), id).toBe(true);
    expect(Boolean(part), id).toBe(counted.has(id));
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
