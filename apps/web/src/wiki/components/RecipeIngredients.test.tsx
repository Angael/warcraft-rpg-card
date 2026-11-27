/** Covers cookbook and potion ingredient rendering using the same handbook data as the wiki. */
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { loadHandbook } from "../lib/loadHandbook";
import { RecipeIngredients } from "./Entry";

async function renderIngredients(id: string, compact = false) {
  const handbook = await loadHandbook();
  const recipe = handbook.byId.get(id);
  if (recipe?.kind !== "recipe") throw new Error(`Missing recipe ${id}`);
  const html = renderToStaticMarkup(
    <MemoryRouter>
      <RecipeIngredients recipe={recipe} compact={compact} />
    </MemoryRouter>,
  );
  return [...html.matchAll(/<ul[^>]*>(.*?)<\/ul>/g)].map((match) =>
    match[1]!
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

describe("RecipeIngredients", () => {
  it("keeps both complete greater healing potion variants in the full view", async () => {
    expect(await renderIngredients("recipe:wieksza_mikstura_leczenia")).toEqual(
      [
        "1× Mikstura Leczenia 1× Krew królów",
        "1× Mniejsza mikstura leczenia 1× Krew królów 1× Dziki Żelazno-kwiat",
      ],
    );
  });

  it("keeps both complete greater energy potion variants in compact previews", async () => {
    expect(
      await renderIngredients("recipe:wieksza_mikstura_energii", true),
    ).toEqual([
      "1× Mikstura Energii 1× Słoneczna trawa",
      "1× Mniejsza mikstura Energii 1× Słoneczna trawa 1× Królewski Mago-Kwiat",
    ]);
  });

  it("renders fractional amounts as separate ingredients in a single recipe", async () => {
    expect(
      await renderIngredients("recipe:gotowanie_piorunujacy_napitek"),
    ).toEqual([
      "1× Piwo 1/2 Butelki Destylatu 1× Owoce 1× Róg Wrzośca 1× Przyprawy Słodkie",
    ]);
  });
});
