/**
 * What the ability card shows for Sali's real save (#35): a path's transformation replaces the
 * text, a talent's cost and cooldown replace the stat rows (no stale "Koszt: 1 Energii" left in
 * the prose), and every stat shows once.
 */
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import sali from "@/domain/save/__fixtures__/v1-exports/sali.json";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { describe, expect, it } from "vitest";
import { abilityTextView, splitAbilityText } from "./abilityText";
import { splitDamageTags } from "./damageTags";

const saliCard = async (abilityId: string) => {
  const character = await parseStoredCharacterAsync(structuredClone(sali));
  if (!character) throw new Error("Sali did not load");
  const item = buildAbilityItems(
    character.abilities.abilities,
    deriveCharacter(character),
  ).find((entry) => entry.ability.abilityId === abilityId);
  if (!item) throw new Error(`${abilityId} not on the sheet`);
  return {
    item,
    text: abilityTextView(item.ability.description, item.derived),
  };
};

const stat = (text: ReturnType<typeof abilityTextView>, label: string) =>
  text.stats.find((row) => row.label === label);

describe("ability card text", () => {
  it("shows Forma Kobry's own text, not Forma Kota's, with the base stats", async () => {
    const { item, text } = await saliCard("ability:dzikosc:forma_kota");
    expect(item.ability.name).toBe("Forma Kobry");
    expect(text.prose).toContain("Przemienia Druida w Formę Kobry");
    expect(text.prose).toContain("Strzał Kobry");
    // It keeps the stats of the form it replaces, not the bear's.
    expect(text.prose).toContain("podstawowe efekty Formy Kota (statystyki");
    expect(text.prose).not.toContain("Niedźwiedzia");
    expect(text.prose).not.toContain("drapieżnego Kota");
    expect(stat(text, "Obrażenia")?.value).toBe("1d10+1/15 AGY [fizyczne]");
    expect(text.stats.some((row) => row.changed)).toBe(false);
    expect(item.derived?.modifications[0]?.rename).toEqual({
      from: "Forma Kota",
      to: "Forma Kobry",
    });
  });

  it("puts Symbioza's cost and cooldown in the stats, once", async () => {
    const { text } = await saliCard("ability:odnowienie:orzezwienie");
    expect(stat(text, "Koszt")).toMatchObject({
      value: "brak",
      changed: { was: "1 Energii" },
    });
    expect(stat(text, "Odnowienie")).toMatchObject({
      value: "raz na 5 tur",
      changed: { was: "raz na 4 tury" },
    });
    expect(text.prose).not.toMatch(/raz na 4 tury|Koszt:/);
    expect(text.stats.filter((row) => row.label === "Koszt")).toHaveLength(1);
    // Right after the cost, where a reader looks for it.
    const labels = text.stats.map((row) => row.label);
    expect(labels.indexOf("Odnowienie")).toBe(labels.indexOf("Koszt") + 1);
  });

  it("moves an unchanged handbook cooldown sentence into the stats too", () => {
    const text = abilityTextView(
      "Leczy sojusznika. Można użyć raz na 4 tury.\n\nTyp: leczenie\nKoszt: 2 Energii",
      {
        legacy: false,
        chanceBonuses: [],
        modifications: [],
        stats: [
          { field: "cooldown", label: "Odnowienie", value: "raz na 4 tury" },
          { field: "cost", label: "Koszt", value: "2 Energii" },
        ],
      },
    );
    expect(text.prose).toBe("Leczy sojusznika.");
    expect(text.stats.map((row) => [row.label, row.value])).toEqual([
      ["Typ", "leczenie"],
      ["Koszt", "2 Energii"],
      ["Odnowienie", "raz na 4 tury"],
    ]);
  });

  it("shows a cooldown worded another way", () => {
    const derived = {
      legacy: false,
      chanceBonuses: [],
      modifications: [],
      stats: [
        {
          field: "cooldown" as const,
          label: "Odnowienie",
          value: "raz na 3 tury",
        },
      ],
    };
    const limited = abilityTextView(
      "Leczy cel. Zdolności można użyć nie częściej niż raz na 3 tury.",
      derived,
    );
    expect(limited.prose).toBe("Leczy cel.");
    expect(limited.stats.map((row) => row.value)).toEqual(["raz na 3 tury"]);
    // Own "Odnowienie" line and the verbatim sentence: one row.
    const stated = abilityTextView(
      "Można użyć raz na 3 tury, jako darmowej akcji.\n\nOdnowienie: raz na 3 tury",
      derived,
    );
    expect(stated.stats).toHaveLength(1);
  });

  it("keeps a lone 'Aktywna:' line as prose and stats after prose", () => {
    const split = splitAbilityText(
      "Aktywna: możesz zużyć 4 ładunki.\n\nTyp: inne\nSzansa: pewne\nNie można używać broni.",
    );
    expect(split.prose).toBe(
      "Aktywna: możesz zużyć 4 ładunki.\n\nNie można używać broni.",
    );
    expect(split.stats).toEqual([
      { label: "Typ", value: "inne" },
      { label: "Szansa", value: "pewne" },
    ]);
  });
});

describe("splitAbilityText: labels with a qualifier and lone stats", () => {
  it("reads 'Zasięg (aktywacja): dotyk' as a stat", () => {
    const { prose, stats } = splitAbilityText(
      "Opis.\n\nTyp: wzmocnienie\nZasięg (aktywacja): dotyk",
    );
    expect(prose).toBe("Opis.");
    expect(stats.map((s) => s.label)).toEqual(["Typ", "Zasięg (aktywacja)"]);
  });

  it("reads a lone known stat line as a stat, a lone unknown one as prose", () => {
    expect(splitAbilityText("Opis.\n\nTyp: pasywna").stats).toEqual([
      { label: "Typ", value: "pasywna" },
    ]);
    expect(splitAbilityText("Aktywna: coś robi.").stats).toEqual([]);
  });
});

describe("splitDamageTags", () => {
  it("turns damage-type tags into chips and leaves other text alone", () => {
    expect(splitDamageTags("1d6+1/10 INT [Natychmiastowe, Fel]")).toEqual([
      "1d6+1/10 INT",
      [
        { label: "Natychmiastowe", tone: "neutral" },
        { label: "Fel", tone: "success" },
      ],
    ]);
    expect(splitDamageTags("zdolność [inna]")).toEqual(["zdolność [inna]"]);
  });
});
