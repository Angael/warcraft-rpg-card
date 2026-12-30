// @vitest-environment happy-dom
/** PU from play: added, changed and removed in "Rozliczenie PU", counted in the general pool, kept after a reload. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

const openBreakdown = async () => {
  const user = await openApp("/info");
  await user.click(
    (await screen.findAllByRole("button", { name: /Rozliczenie PU/ }))[0],
  );
  const dialog = within(
    await screen.findByRole("dialog", { name: "Rozliczenie PU" }),
  );
  const total = () => {
    const [, spent, of] =
      /wydano ([\d.]+) z (\d+)/.exec(
        dialog
          .getByRole("progressbar", { name: /^PU ogólne/ })
          .getAttribute("aria-label") ?? "",
      ) ?? [];
    return { spent: Number(spent), total: Number(of) };
  };
  return { user, dialog, total };
};

it("counts PU the player adds, and the potion only once", async () => {
  seedSave(dalinar);
  let { user, dialog, total } = await openBreakdown();
  const before = total();

  await user.click(dialog.getByRole("button", { name: "Dodaj PU" }));
  await user.keyboard("Trening");
  const pu = dialog.getByLabelText("PU: Trening");
  await user.clear(pu);
  await user.type(pu, "3");
  await waitFor(() => expect(total().total).toBe(before.total + 3));

  const potion = /^Mikstura Prawdziwego Spokoju/;
  await user.click(dialog.getByRole("button", { name: potion }));
  await waitFor(() => expect(total().total).toBe(before.total + 4));
  expect(dialog.queryByRole("button", { name: potion })).toBeNull();
  await waitFor(() =>
    expect(readSave().character.extraPu).toMatchObject([
      { pu: 3, reason: "Trening" },
      { id: "recipe:mikstura_prawdziwego_spokoju", pu: 1 },
    ]),
  );

  ({ user, dialog, total } = await openBreakdown());
  expect(total().total).toBe(before.total + 4);
  await user.click(dialog.getByRole("button", { name: "Usuń: Trening" }));
  // What was bought stays bought.
  await waitFor(() =>
    expect(total()).toEqual({ ...before, total: before.total + 1 }),
  );
});
