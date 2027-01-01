// @vitest-environment happy-dom
/** Charges and things on the sheet: they come by themselves, are paid with the button and are there after a reload. */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { act, screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

const store = async () =>
  (await import("@/store/characterStore")).useCharacterStore.getState();

const own = async (...ids: string[]) => {
  const { replaceCharacter } = await store();
  const { withCharges } = await import("@/domain/abilities/charges/charges");
  const { character } = await store();
  const [first] = character.abilities.abilities;
  act(() =>
    replaceCharacter(
      withCharges({
        ...character,
        resources: { ...character.resources, preparationPoints: 1 },
        abilities: {
          ...character.abilities,
          abilities: [
            ...character.abilities.abilities,
            ...ids.map((abilityId) => ({ ...first, abilityId, bought: true })),
          ] as typeof character.abilities.abilities,
        },
      }),
    ),
  );
};
const charge = (id: string) =>
  readSave().character.resources.custom.find(
    (it: { id: string }) => it.id === id,
  );

it("the Ładunki kept by hand become Napięcie, and grow at the end of a turn", async () => {
  const save = structuredClone(sali) as { character?: unknown };
  seedSave(save);
  const user = await openApp("/battle");
  await waitFor(() =>
    expect(charge("napiecie")).toMatchObject({ name: "Napięcie", max: 10 }),
  );
  const before = charge("napiecie").current;
  await user.click(
    await screen.findByRole("button", { name: "Zacznij walkę bez kampanii" }),
  );
  const { updateResource, character } = await store();
  const energy = character.resources.energy?.current ?? 0;
  act(() => updateResource("energy", { current: energy - 3 }));
  await user.click(
    await screen.findByRole("button", { name: "Następna tura" }),
  );
  await waitFor(() => expect(charge("napiecie").current).toBe(before + 1));
  // Nothing spent in this one.
  await user.click(screen.getByRole("button", { name: "Następna tura" }));
  expect(charge("napiecie").current).toBe(before + 1);

  await openApp("/battle");
  await waitFor(() =>
    expect(
      readSave().character.resources.custom.filter(
        ({ name }: { name: string }) => /adunki|Napięcie/.test(name),
      ),
    ).toHaveLength(1),
  );
});

it("asks for the damage where a charge needs it, also after a basic attack", async () => {
  seedSave(sali);
  const user = await openApp("/battle");
  await screen.findByRole("button", { name: "Zacznij walkę bez kampanii" });
  expect(screen.queryByRole("button", { name: /^Atakuj/ })).toBeNull();
  await own("ability:furia:pragnienie_juchy");
  const [attack] = await screen.findAllByRole("button", { name: /^Atakuj/ });
  await user.click(attack!);
  const ask = within(document.querySelector<HTMLElement>("[data-ask]")!);
  await user.click(ask.getByRole("button", { name: /^Udane/ }));
  expect(charge("jucha")?.current ?? 0).toBe(0);
  await user.type(ask.getByRole("textbox", { name: "Obrażenia" }), "7");
  await user.click(ask.getByRole("button", { name: /^Udane/ }));
  await waitFor(() => expect(charge("jucha").current).toBe(1));
});

it("a poison is made, counted beside the ability and put on the weapon", async () => {
  seedSave(sali);
  let user = await openApp("/abilities");
  await screen.findByLabelText("Menu postaci");
  await own("ability:zabojstwo:trucizny_na_bronie");
  const apply = await screen.findByRole("button", {
    name: /^Zatruj broń: /,
  });
  expect(apply.getAttribute("aria-disabled")).toBe("true");
  await user.click(
    screen.getByRole("button", { name: "Wytwórz: Wytworzenie Trucizny" }),
  );
  const ask = within(document.querySelector<HTMLElement>("[data-ask]")!);
  await user.click(ask.getByRole("button", { name: /^Wytwórz/ }));
  await waitFor(() =>
    expect(readSave().character.gear.at(-1)).toMatchObject({
      name: "Trucizna Przeciwkrzepliwa",
      count: 1,
    }),
  );
  user = await openApp("/abilities");
  await user.click(
    await screen.findByRole("button", { name: /^Zatruj broń: / }),
  );
  await user.click(
    await screen.findByRole("button", { name: /jedno trafienie mniej$/ }),
  );
  await waitFor(() =>
    expect(
      Object.values(
        readSave().character.uses as Record<string, { on?: { hits?: number } }>,
      ).some(({ on }) => on?.hits === 5),
    ).toBe(true),
  );
});
