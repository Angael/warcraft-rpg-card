// @vitest-environment happy-dom
/** A player passes time on their own sheet: what time renews comes back, Gniew goes out. */
import dalinar from "@/domain/save/__fixtures__/v2-saves/dalinar.json";
import zhaara from "@/domain/save/__fixtures__/v2-saves/zhaara.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

const pool = (name: string) => screen.getByRole("slider", { name });
const currentOf = (slider: HTMLElement) =>
  Number(slider.getAttribute("aria-valuenow"));
const maxOf = (slider: HTMLElement) =>
  Number(slider.getAttribute("aria-valuemax"));

const passAnHour = async (user: Awaited<ReturnType<typeof openApp>>) => {
  await user.click(
    await screen.findByRole("button", { name: "Upływ czasu: odnów zasoby" }),
  );
  const panel = await screen.findByRole("dialog", { name: "Upływ czasu" });
  await user.click(within(panel).getByRole("radio", { name: "1 godz." }));
  await user.click(within(panel).getByRole("button", { name: "Mija 1 godz." }));
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "Upływ czasu" })).toBeNull(),
  );
};

it("an hour refills spent stamina and energy, and says why", async () => {
  seedSave({
    ...zhaara,
    resources: { ...zhaara.resources, energy: 0, stamina: 1 },
  });
  const user = await openApp("/info");
  await screen.findByRole("slider", { name: "Kondycja" });
  expect(currentOf(pool("Kondycja"))).toBe(1);
  expect(currentOf(pool("Energia"))).toBe(0);

  await user.click(
    screen.getByRole("button", { name: "Upływ czasu: odnów zasoby" }),
  );
  // What the time gives by the rules, not how much is missing.
  const gains = await screen.findByRole("list", { name: "Odnowi się" });
  expect(gains.textContent).toContain("Energiamaks.");
  const panel = within(screen.getByRole("dialog", { name: "Upływ czasu" }));
  expect(gains.textContent).toContain("Zdrowie0");
  // Nobody is hurt, and eight hours still say their point of health.
  await user.click(panel.getByRole("radio", { name: "Noc" }));
  expect(gains.textContent).toContain("Zdrowie+1");
  await user.keyboard("{Escape}");

  await passAnHour(user);

  await waitFor(() =>
    expect(currentOf(pool("Kondycja"))).toBe(maxOf(pool("Kondycja"))),
  );
  expect(maxOf(pool("Kondycja"))).toBeGreaterThan(1);
  expect(currentOf(pool("Energia"))).toBe(maxOf(pool("Energia")));
  // Read out once, politely; the caption on screen says the same.
  expect(
    screen
      .getByText(/^Minęła 1 godz\.: Energia \+\d+, Kondycja \+\d+\.$/)
      .getAttribute("aria-live"),
  ).toBe("polite");
});

it("an hour puts Gniew out", async () => {
  seedSave({
    ...dalinar,
    resources: { ...dalinar.resources, energy: 3 },
  });
  const user = await openApp("/info");
  expect(currentOf(await screen.findByRole("slider", { name: "Gniew" }))).toBe(
    3,
  );

  await passAnHour(user);

  await waitFor(() => expect(currentOf(pool("Gniew"))).toBe(0));
});
