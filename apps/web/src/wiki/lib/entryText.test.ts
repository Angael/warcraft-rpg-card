import type { HandbookEntry } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import {
  abilityMeta,
  bodyText,
  capitalizeFirst,
  creatureAction,
  creatureStats,
  normActivation,
  parseFieldsFromText,
  questOf,
  statFields,
} from "./entryText";

const ability = {
  id: "ability:orez:heroiczny_cios",
  kind: "ability",
  name: "Heroiczny cios",
  page: 255,
  text: "Wyprowadza potężny cios.\nTyp: uderzenie\nObrażenia: 1d8+1/20 STR\nKoszt: 3 Gniewu",
  activation: "(aktywna)",
  fields: { Typ: "uderzenie", Obrażenia: "1d8+1/20 STR", Koszt: "3 Gniewu" },
} as HandbookEntry;

const talent = {
  id: "talent:lowca:5:strzal_kobry",
  kind: "talent",
  name: "Strzał Kobry",
  page: 281,
  classId: "class:lowca",
  level: 5,
  activation: "aktywna",
  text: "wystrzeliwujesz zatruty pocisk [istota średnia]. Raz na 3 tury. [Typ: strzał; Czas rzucania: darmowe; Koszt: 3 Energii; Szansa: BS + MBS + 5]",
} as HandbookEntry;

describe("entryText", () => {
  it("normalizes activation with or without parentheses", () => {
    expect(normActivation("(aktywna)")).toBe("aktywna");
    expect(normActivation("Pasywna")).toBe("pasywna");
    expect(normActivation(undefined)).toBeUndefined();
  });

  it("drops field lines already shown in the stat card", () => {
    expect(bodyText(ability)).toBe("Wyprowadza potężny cios.");
  });

  it("parses an inline stat bracket when fields are missing", () => {
    expect(statFields(talent)).toEqual({
      Typ: "strzał",
      "Czas rzucania": "darmowe",
      Koszt: "3 Energii",
      Szansa: "BS + MBS + 5",
    });
    expect(bodyText(talent)).toBe(
      "Wystrzeliwujesz zatruty pocisk [istota średnia]. Raz na 3 tury.",
    );
  });

  it("parses stat lines as a fallback and ignores prose", () => {
    expect(parseFieldsFromText("Typ: aura\nZasięg: 5\nTekst.")).toEqual({
      Typ: "aura",
      Zasięg: "5",
    });
    expect(parseFieldsFromText("Wymagania: brak.")).toBeUndefined();
  });

  it("strips a leading activation marker and capitalizes", () => {
    const e = { ...talent, text: "(aktywna) zadaje cios." } as HandbookEntry;
    expect(bodyText(e)).toBe("Zadaje cios.");
    expect(capitalizeFirst("„cytat”")).toBe("„cytat”");
  });

  it("splits two-column creature stats and finds action brackets", () => {
    const { core, other } = creatureStats({
      WS: "15",
      Unik: "30        Parada: 15",
      "Szansa na": "",
      "[Typ": "x",
    });
    expect(core).toEqual([["WS", "15"]]);
    expect(other).toEqual([
      ["Unik", "30"],
      ["Parada", "15"],
    ]);
    const a = creatureAction(
      "x\n Kula – pali.\n[Typ: pocisk; Koszt: 3 Energii]\n",
      { name: "Kula", text: "Kula – pali." },
    );
    expect(a).toEqual({
      text: "Pali.",
      fields: { Typ: "pocisk", Koszt: "3 Energii" },
    });
  });

  it("drops text that only repeats the name with wiki links", () => {
    const e = {
      id: "pathOption:x",
      kind: "pathOption",
      name: "+2 Energii",
      page: 1,
      text: "+2 [[Energii|keyword:energia]]",
    } as HandbookEntry;
    expect(bodyText(e)).toBe("");
  });

  it("keeps lines whose value differs from the field, and repeated labels", () => {
    const e = {
      ...ability,
      text: "Etap 1.\nKoszt: 3 Mocy, 6 Energii\nEtap 2.\nKoszt: brak\nPasywna: pełny opis efektu",
      fields: { Koszt: "brak", Pasywna: "pełny opis" },
    } as HandbookEntry;
    expect(bodyText(e)).toBe(
      "Etap 1.\nKoszt: 3 Mocy, 6 Energii\nEtap 2.\nKoszt: brak\nPasywna: pełny opis efektu",
    );
  });

  it("keeps stat brackets that the card does not render", () => {
    const e = {
      id: "supplement:x",
      kind: "supplement",
      name: "Forma",
      page: 1,
      text: "Rzut Sadzonką [Typ: pocisk; Obrażenia: 1d6; Zasięg: 8].",
    } as HandbookEntry;
    expect(bodyText(e)).toBe(e.text);
    const t2 = {
      ...talent,
      text: "a [Typ: x; Koszt: 1] b [Typ: y; Koszt: 2]",
      fields: { Typ: "x", Koszt: "1" },
    } as HandbookEntry;
    expect(bodyText(t2)).toBe("A b [Typ: y; Koszt: 2]");
  });
});

describe("ability header, quest and table notes", () => {
  const oldAbility = {
    id: "ability:x:specyficzne_wywary",
    kind: "ability",
    name: "Specyficzne Wywary",
    page: 421,
    activation: "pasywna",
    text: "[Brak kosztu PU; Wymagania: Poziom 5]\nUmożliwia tworzenie mikstur.",
  } as HandbookEntry;

  it("parses the old-format PU/requirements bracket and drops it from the body", () => {
    expect(abilityMeta(oldAbility)).toEqual({
      puCost: 0,
      requirements: ["Poziom 5"],
    });
    expect(bodyText(oldAbility)).toBe("Umożliwia tworzenie mikstur.");
    expect(
      abilityMeta({ ...oldAbility, text: "(1,5 PU) Tekst." } as HandbookEntry),
    ).toEqual({ puCost: 1.5, requirements: [] });
  });

  it("prefers typed puCost / requirements", () => {
    const e = {
      ...oldAbility,
      text: "Umożliwia tworzenie mikstur.",
      puCost: 2,
      requirements: ["zdolność „Herbalizm”"],
    } as HandbookEntry;
    expect(abilityMeta(e)).toEqual({
      puCost: 2,
      requirements: ["zdolność „Herbalizm”"],
    });
  });

  it("parses a quest from old-format text and leaves no body", () => {
    const e = {
      ...oldAbility,
      activation: "zadanie",
      text: "Zadanie (!): Zużyj 40 Punktów.\nNagroda (?): Znajdujesz jeszcze jedną roślinę.",
    } as HandbookEntry;
    expect(questOf(e)).toEqual({
      task: "Zużyj 40 Punktów.",
      reward: "Znajdujesz jeszcze jedną roślinę.",
    });
    expect(bodyText(e)).toBe("");
    const typed = {
      ...e,
      text: "Uwaga końcowa.",
      quest: { task: "A", reward: "B" },
    } as HandbookEntry;
    expect(questOf(typed)).toEqual({ task: "A", reward: "B" });
    // Typed quest whose verbatim copy is still in the text.
    expect(
      bodyText({
        ...e,
        quest: {
          task: "Zużyj 40 Punktów.",
          reward: "Znajdujesz jeszcze jedną roślinę.",
        },
      } as HandbookEntry),
    ).toBe("");
    expect(bodyText(typed)).toBe("Uwaga końcowa.");
  });

  it("never returns a raw table dump as table notes", () => {
    const table = {
      id: "table:bronie",
      kind: "table",
      name: "BRONIE DWURĘCZNE",
      page: 488,
      columns: ["Nazwa", "Obrażenia", "Cena", "Waga"],
      rows: [
        ["Miecz Dwuręczny", "d10+1/10 STR", "45 srebra", "2 j."],
        ["Kostur", "d8+1/10 STR", "15 srebra", "1,5 j."],
      ],
      text: "BRONIE DWURĘCZNE\nNazwa\nMiecz Dwuręczny\n\nCena\n30 srebra\n\nWaga:\n1 j.\n\nKostur\n\nd8+1/10 STR\n\nCeny obowiązują w dużych miastach Przymierza.",
    } as HandbookEntry;
    expect(bodyText(table)).toBe(
      "Ceny obowiązują w dużych miastach Przymierza.",
    );
    expect(bodyText({ ...table, text: "" } as HandbookEntry)).toBe("");
  });
});
