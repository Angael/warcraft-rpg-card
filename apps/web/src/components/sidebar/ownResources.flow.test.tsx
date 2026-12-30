// @vitest-environment happy-dom
/** A player's own resources stand beside Triumf: adding, using and removing them never touches it. */
import { toSave } from "@/domain/save/saveV2";
import { bothPools } from "@/test/bothPools";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { expect, it } from "vitest";

const bar = async (name: RegExp) =>
  (await screen.findAllByRole("slider", { name }))[0]!;

const openDialog = async (user: UserEvent) => {
  await user.click(
    screen.getAllByLabelText("Bonusy od MG i własne zasoby")[0]!,
  );
  return within(await screen.findByRole("dialog"));
};
const save = async (user: UserEvent, dialog: ReturnType<typeof within>) => {
  await user.click(dialog.getByRole("button", { name: "Zapisz" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
};

it("keeps Triumf beside two own resources, also after a reload", async () => {
  seedSave(toSave(bothPools("pathOption:wojownik:rycerz:1:swiety_wojownik")));
  let user = await openApp("/stats");
  const triumph = (await bar(/Triumf/)).getAttribute("aria-valuenow");
  expect(triumph).toBe((await bar(/Triumf/)).getAttribute("aria-valuemax"));

  let dialog = await openDialog(user);
  for (const [index, name, max] of [
    [1, "Honor", "7"],
    [2, "Totemy", "3"],
  ] as const) {
    await user.click(dialog.getByRole("button", { name: "Dodaj zasób" }));
    await user.type(dialog.getByLabelText(`Nazwa zasobu ${index}`), name);
    await user.type(dialog.getByLabelText(`Maksimum zasobu ${index}`), max);
  }
  await user.click(dialog.getByLabelText("Wygląd zasobu 2"));
  await user.click(await screen.findByLabelText("Liść"));
  await user.click(screen.getByLabelText("Turkusowy"));
  await user.keyboard("{Escape}");
  await save(user, dialog);
  expect((await bar(/Totemy/)).getAttribute("aria-valuemax")).toBe("3");

  const { custom } = readSave().character.resources;
  expect(
    custom.find(({ name }: { name: string }) => name === "Totemy"),
  ).toMatchObject({ icon: "leaf", color: "teal" });
  expect(new Set(custom.map(({ id }: { id: string }) => id)).size).toBe(3);

  user = await openApp("/stats");
  expect((await bar(/Triumf/)).getAttribute("aria-valuenow")).toBe(triumph);
  expect((await bar(/Honor/)).getAttribute("aria-valuemax")).toBe("7");

  dialog = await openDialog(user);
  await user.click(dialog.getAllByRole("button", { name: "Usuń zasób" })[0]!);
  await save(user, dialog);
  expect(readSave().character.resources.custom[1]).toMatchObject({
    icon: "leaf",
    color: "teal",
  });
  expect(screen.queryByRole("slider", { name: /Honor/ })).toBeNull();
  expect((await bar(/Totemy/)).getAttribute("aria-valuemax")).toBe("3");
  expect((await bar(/Triumf/)).getAttribute("aria-valuenow")).toBe(triumph);
});
