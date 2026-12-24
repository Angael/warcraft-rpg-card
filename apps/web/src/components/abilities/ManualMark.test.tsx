import { cleanup, render, screen } from "@testing-library/react";
// @vitest-environment happy-dom
import { RENEWAL_RULES } from "@wrpg/campaign";
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { afterEach, expect, it } from "vitest";
import { ManualMark } from "./ManualMark";
import { MANUAL_ENTRIES } from "./manualEntries";

afterEach(cleanup);

it("marks only entries the handbook has, and always says which part when renewal counts the rest", () => {
  const known = new Set<string>([...HANDBOOK_ENTRIES].map(({ id }) => id));
  const counted = new Set(RENEWAL_RULES.map(({ id }) => id));
  for (const [id, { part }] of Object.entries(MANUAL_ENTRIES)) {
    expect(known.has(id), id).toBe(true);
    if (counted.has(id)) expect(part, id).toBeTruthy();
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
