// @vitest-environment happy-dom
/** A quest ability on the sheet: counting completes it, its reward joins the sheet and both survive a reload. */
import { toPersistedCharacter } from "@/domain/save/persist";
import { fillDerivedFields } from "@/domain/save/saveV2";
import { openApp, seedSave } from "@/test/renderApp";
import { createDefaultCharacter } from "@/types/character";
import { screen, within } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";

const POTIONS = "pathOption:mag:alchemik:1:kunsztowne_mikstury";
const ADEPT = "ability:ksiega_tajemnic_alchemicznych:zielarz_adept";

beforeEach(() => {
  const base = createDefaultCharacter();
  seedSave(
    toPersistedCharacter(
      fillDerivedFields({
        ...base,
        name: "Alchemik",
        isCreated: true,
        raceId: "race:ludzie",
        classId: "class:mag",
        pathId: "classPath:mag:alchemik",
        experience: { ...base.experience, level: 3 },
        quests: { [POTIONS]: { counts: [19] } },
        abilities: {
          ...base.abilities,
          abilities: [{ abilityId: ADEPT, bought: true }],
        },
      }),
    ),
  );
});

const card = async (name: RegExp) => {
  const heading = await screen.findByRole("heading", { name });
  return within(heading.closest("article")!);
};
const stat = async (label: string) => {
  await openApp("/stats");
  const plate = await screen.findByLabelText(new RegExp(`^${label}: \\d+$`));
  return Number(plate.getAttribute("aria-label")?.split(": ")[1]);
};

it("the last counted potion completes the quest and gives its INT, also after a reload", async () => {
  const before = await stat("Inteligencja \\(INT\\)");
  const user = await openApp("/abilities");
  const quest = await card(/Kunsztowne mikstury/i);
  await user.click(
    quest.getByRole("button", { name: "Wykonane mikstury: +1" }),
  );
  expect(
    await quest.findByRole("button", { name: "Ukończone", pressed: true }),
  ).toBeTruthy();
  expect(await stat("Inteligencja \\(INT\\)")).toBe(before + 4);
});

it("the counter on a Zielarz card is the one of the alchemy page, and completes it by itself", async () => {
  const before = await stat("Percepcja \\(PER\\)");
  let user = await openApp("/abilities");
  const quest = await card(/Zielarz: Adept/);
  expect(quest.queryByRole("button", { name: /ukończone/i })).toBeNull();
  const field = quest.getByLabelText("Herbalizm (PP)");
  await user.clear(field);
  await user.type(field, "9{Enter}");
  user = await openApp("/alchemy");
  expect(screen.queryAllByTestId("herbalism-reward")).toHaveLength(0);
  await user.click(
    await screen.findByRole("button", {
      name: "Punkty Przygotowania zużyte na Herbalizm: +1",
    }),
  );
  expect((await screen.findByTestId("herbalism-reward")).textContent).toContain(
    "Zielarz: Adept",
  );
  expect(screen.getAllByTestId("unlock-burst")).toHaveLength(1);
  expect(await stat("Percepcja \\(PER\\)")).toBe(before + 3);
});
