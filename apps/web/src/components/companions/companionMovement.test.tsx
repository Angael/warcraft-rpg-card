// @vitest-environment happy-dom
/** Movement written by hand: in the rider's stats and on the companion's own card. */
import { DerivedStats } from "@/components/stats/DerivedStatsTile";
import { companionView } from "@/domain/companions/companionStats";
import { UNDEAD_MOUNT_ID } from "@/domain/companions/creatureCatalog";
import { createDefaultCharacter } from "@/types/character";
import type { Companion, CompanionBlock } from "@/types/companions";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CompanionDetails } from "./CompanionDetails";

afterEach(cleanup);

const mount = (change: Partial<Companion>): Companion => ({
  id: "mount",
  kind: "mount",
  name: "Gallant",
  health: null,
  active: true,
  note: "",
  ...change,
});
const own = (stats: CompanionBlock["stats"]) =>
  mount({
    block: { type: "", size: "", stats, characteristics: {}, abilities: [] },
  });

const inSaddle = (companion: Companion) => {
  const character = {
    ...createDefaultCharacter(),
    isCreated: true,
    companions: [companion],
    riddenCompanionId: companion.id,
  };
  character.characteristics.AGY.base = 30;
  const { container } = render(<DerivedStats character={character} />);
  return container.textContent;
};

it("shows the ridden mount's movement as a number, however it was written", () => {
  expect(
    inSaddle(own({ move: "7 j.", charge: "10", run: "5+1/10 AGY" })),
  ).toMatch(/Ruch7jSzarża10jBieg8j/);
});

it("shows no number for a bone mount whose bones are unknown", () => {
  expect(inSaddle(mount({ creatureId: UNDEAD_MOUNT_ID }))).toMatch(
    /Ruch–Szarża–Bieg–/,
  );
});

it("shows Szarża and Bieg also without Ruch", () => {
  const text = (stats: CompanionBlock["stats"]) =>
    render(<CompanionDetails view={companionView(own(stats))} values={null} />)
      .container.textContent;
  expect(text({ charge: "9" })).toContain("Ruch / szarża– / 9");
  expect(text({ run: "14" })).toContain("Ruch / szarża / bieg– / – / 14");
  expect(text({})).not.toContain("Ruch");
});
