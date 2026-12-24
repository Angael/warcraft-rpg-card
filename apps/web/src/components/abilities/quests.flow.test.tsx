// @vitest-environment happy-dom
/** A quest ability on the sheet: counting completes it, its reward joins the sheet and both survive a reload. */
import { toPersistedCharacter } from "@/domain/save/persist";
import { fillDerivedFields } from "@/domain/save/saveV2";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { createDefaultCharacter } from "@/types/character";
import { screen, waitFor, within } from "@testing-library/react";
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

it("a Zielarz quest marked on its card is the one of the alchemy page", async () => {
  const before = await stat("Percepcja \\(PER\\)");
  const user = await openApp("/abilities");
  const quest = await card(/Zielarz: Adept/);
  await user.click(
    quest.getByRole("button", { name: "Oznacz jako ukończone" }),
  );
  await waitFor(() =>
    expect(JSON.stringify(readSave())).toContain(
      `"completedQuestIds":["${ADEPT}"]`,
    ),
  );
  expect(await stat("Percepcja \\(PER\\)")).toBe(before + 3);
});
