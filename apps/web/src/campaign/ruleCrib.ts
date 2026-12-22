/**
 * Why: what a GM looks up in the middle of a fight, picked from the handbook into a few short cribs for the GM's screen.
 * The text is always the handbook's own (lib/handbookRules): a changed or missing phrase throws and fails the tests.
 * Use in: RuleCrib. Keep out: rendering, and retyped rules.
 */
import {
  ruleExcerpt,
  ruleList,
  ruleName,
  ruleText,
  tableRows,
} from "@/lib/handbookRules";

export interface CribLine {
  /** What it is about: "Bieg", "96-97". */
  name?: string;
  /** Its cost: "0,5 tury". */
  note?: string;
  text: string;
}
export interface CribPart {
  title?: string;
  lines: CribLine[];
}
export interface Crib {
  id: string;
  name: string;
  parts: CribPart[];
}

const MOVES = "keyword:ruch";
const REACTIONS = "keyword:reakcja";
const DEGREES = "rule:okreslanie_stopni_sukcesu_lub_porazki";

/** A whole entry under its own name. */
const entry = (id: string): CribLine => ({
  name: ruleName(id),
  text: ruleText(id),
});

const rows = (id: string, from = 0): CribLine[] =>
  tableRows(id)
    .slice(from)
    .map(([name = "", text = ""]) => ({ name, text }));

/** The tables of bad luck all start with the same row, which is told once. */
const badLuck = (title: string, id: string): CribPart => ({
  title,
  lines: rows(id, 1),
});

export const CRIBS: readonly Crib[] = [
  {
    id: "rolls",
    name: "Rzuty",
    parts: [
      {
        lines: [
          {
            name: "Stopnie sukcesu",
            text: ruleExcerpt(DEGREES, "Zdanie testu", "Przykłady:"),
          },
          entry("keyword:trafienie_krytyczne"),
          entry("keyword:punkty_przeznaczenia"),
          entry("rule:niepowodzenie_rzucania_zdolnosci"),
        ],
      },
    ],
  },
  {
    id: "actions",
    name: "Akcje",
    parts: [
      {
        lines: [
          {
            name: "W jednej turze",
            text: ruleExcerpt(
              "rule:mechaniki_gry",
              "Istota nie może wykonać dwóch",
              "Typy akcji to:",
            ),
          },
          entry("keyword:atak_podstawowy"),
          ...ruleList("keyword:akcje_inne"),
          entry("keyword:czekanie"),
        ],
      },
    ],
  },
  {
    id: "moves",
    name: "Ruch",
    parts: [
      {
        lines: [
          {
            name: "Ruch",
            text: ruleExcerpt(MOVES, "Akcja „Ruch”", "Akcja „Szarża”"),
          },
          {
            name: "Szarża",
            text: ruleExcerpt(MOVES, "Akcja „Szarża”", "Akcja „Bieg”"),
          },
          {
            name: "Bieg",
            text: ruleExcerpt(MOVES, "Akcja „Bieg”", "Akcja „Skok”"),
          },
          {
            name: "Skok",
            text: ruleExcerpt(MOVES, "Akcja „Skok”", "Akcja ta dzieli"),
          },
          {
            name: "Skok w dal",
            text: ruleExcerpt(MOVES, "„Skok w dal” ma", "Niektóre czynniki"),
          },
          { name: "Skok wzwyż", text: ruleExcerpt(MOVES, "„Skok wzwyż” ma") },
          entry("keyword:trudny_teren"),
          entry("rule:blokowanie_ruchu"),
        ],
      },
    ],
  },
  {
    id: "reactions",
    name: "Reakcje",
    parts: [
      {
        lines: [
          {
            name: "Reakcja",
            text: ruleExcerpt(REACTIONS, "Akcja „Reakcja”", "„Blok”, darmowa"),
          },
          {
            name: "Blok",
            text: ruleExcerpt(
              REACTIONS,
              "„Blok” jest nietypową",
              "Akcja „Atak okazji”",
            ),
          },
          {
            name: "Atak okazji",
            text: ruleExcerpt(REACTIONS, "Akcja „Atak okazji”"),
          },
        ],
      },
    ],
  },
  {
    id: "luck",
    name: "Pech",
    parts: [
      {
        lines: [
          entry("keyword:pech"),
          ...rows("table:akcje_reakcji").slice(0, 1),
        ],
      },
      badLuck("Atak", "table:ataki_podstawowe_i_zdolnosci_typu_uderzenie"),
      badLuck("Strzał", "table:strzaly_podstawowe_i_zdolnosci_typu_strzal"),
      badLuck(
        "Pocisk, natychmiastowe, przywołanie",
        "table:zdolnosci_typu_pocisk_natychmiastowe_i_przywolanie",
      ),
      badLuck(
        "Wzmocnienie",
        "table:zdolnosci_typu_wzmocnienie_wzmocnienie_ataku_i_wzmocnienie_strzalu",
      ),
      badLuck("Reakcja", "table:akcje_reakcji"),
    ],
  },
  {
    id: "wounds",
    name: "Rany",
    parts: [
      {
        lines: [
          entry("keyword:zycie"),
          entry("rule:utrata_przytomnosci"),
          entry("keyword:powalenie"),
          entry("rule:obrazenia_od_upadku"),
          entry("rule:kolizja_przy_przesunieciach"),
        ],
      },
    ],
  },
  {
    id: "hiding",
    name: "Ukrycie",
    parts: [
      { lines: [{ text: ruleText("table:tabela_ukrycia") }] },
      {
        title: "W ukryciu można",
        lines: rows("table:tabela_ukrycia").map(({ name = "" }) => ({
          text: name,
        })),
      },
      {
        title: "Kończy ukrycie",
        lines: rows("table:tabela_ukrycia").map(({ text }) => ({ text })),
      },
    ],
  },
  {
    id: "travel",
    name: "Podróż",
    parts: [
      {
        lines: [
          entry("rule:sen_i_odpoczynek"),
          entry("rule:trudne_warunki_klimatyczne"),
        ],
      },
    ],
  },
];
