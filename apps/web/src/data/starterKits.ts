/**
 * Why: class starting equipment ("Ekwipunek początkowy") as app data. The handbook prints each kit
 * only as prose in its class entry ("miecz dwuręczny lub topór jednoręczny + tarcza"), with no item
 * stats, so the weapons, armour and weights the sheet needs live here, keyed by handbook class id.
 * Source: 10.1.0 class descriptions (pp. 50–56) and equipment tables (pp. 487–492).
 * Use in: the wizard preview and creation's equipment initializer.
 * Unspecified weight stays unset in the equipment notes.
 * The handbook allows the kit to be adjusted for the campaign, so creation
 * treats the whole kit as optional.
 */
import type { ClassId } from "@/types/enums";
import type { ArmorPiece, Item, Weapon } from "@/types/schemas";

export interface StarterKitOption {
  /** Stable id within its choice; never rename. */
  optionId: string;
  label: string;
  items: StarterKitItem[];
}

/** One "... lub ..." pick from the handbook list. */
export interface StarterKitChoice {
  /** Stable id within the class kit; never rename. */
  choiceId: string;
  label: string;
  options: StarterKitOption[];
}

export interface ClassStarterKit {
  /** Pick-one groups; empty when the class has none. */
  choices: StarterKitChoice[];
  /** Always-included items. */
  items: StarterKitItem[];
}

type StarterKitItem = Item & { weapon?: Weapon; armor?: ArmorPiece };

const item = (
  name: string,
  quantity = 1,
  description = "",
  weight = 0,
): Item => ({ name, quantity, weight, description });

const rations = (days: number): Item =>
  item(`Prowiant na ${days} dni`, 1, "", days / 10);

const weapon = (
  name: string,
  type: Weapon["type"],
  damage: string,
  weight: number,
  count = 1,
  notes = "",
): StarterKitItem => ({
  ...item(name, count, notes, weight),
  weapon: { name, type, damage, hitModifier: 0, count, weight, notes },
});

const armor = (
  name: string,
  slot: string,
  armorValue: number,
  weight: number,
  notes: string,
): StarterKitItem => ({
  ...item(name, 1, notes, weight),
  armor: { name, slot, armorValue, weight, notes },
});

const twoHandedSword = weapon("Miecz dwuręczny", "melee", "1d10+1/10 STR", 2);
const oneHandedAxe = weapon("Topór jednoręczny", "melee", "1d6+1/20 STR", 1);
const shield = weapon("Tarcza", "other", "", 0.4, 1, "15% na Blok");
const staff = weapon("Kostur", "melee", "1d8+1/10 STR", 1.5, 1, "+5 UM");
const chainmail = armor("Kolczuga", "Tułów", 1.25, 2, "lekki pancerz");
const rope = item("Lina (20 metrów)", 1, "", 1);
const flint = item("Krzesiwo", 1, "", 0.5);

const weaponOption = (
  optionId: string,
  label: string,
  items: StarterKitItem[],
): StarterKitOption => ({ optionId, label, items });

const weaponChoice = (options: StarterKitOption[]): StarterKitChoice => ({
  choiceId: "bron",
  label: "Broń",
  options,
});

export const CLASS_STARTER_KITS: Partial<Record<ClassId, ClassStarterKit>> = {
  "class:wojownik": {
    choices: [
      weaponChoice([
        weaponOption("miecz_dwureczny", "Miecz dwuręczny", [twoHandedSword]),
        weaponOption("topor_tarcza", "Topór jednoręczny + tarcza", [
          oneHandedAxe,
          shield,
        ]),
      ]),
      {
        choiceId: "bron_miotana",
        label: "Broń miotana",
        options: [
          weaponOption("oszczepy", "3x Oszczep", [
            weapon("Oszczep", "thrown", "1d8+1/20 STR", 1, 3),
          ]),
          weaponOption("topory_do_rzucania", "5x Topór do rzucania", [
            weapon("Topór do rzucania", "thrown", "1d6+1/20 STR", 0.4, 5),
          ]),
        ],
      },
    ],
    items: [chainmail, rations(5)],
  },
  "class:paladyn": {
    choices: [
      weaponChoice([
        weaponOption("miecz_dwureczny", "Miecz dwuręczny", [twoHandedSword]),
        weaponOption("maczuga_tarcza", "Maczuga jednoręczna + tarcza", [
          weapon("Maczuga jednoręczna", "melee", "1d6+1/20 STR", 1.5),
          shield,
        ]),
      ]),
    ],
    items: [chainmail, item("Bandaż", 5, "", 0.1), rations(4)],
  },
  "class:lowca": {
    choices: [
      weaponChoice([
        weaponOption("dzida_dwureczna", "Dzida dwuręczna", [
          weapon("Dzida dwuręczna", "melee", "1d10+1/10 STR", 2.5),
        ]),
        weaponOption("luk_strzaly", "Łuk + 40 strzał", [
          weapon("Łuk", "ranged", "1d8+1/10 PER", 1.5),
          item("Strzała", 40, "", 0.02),
        ]),
      ]),
    ],
    items: [rope, item("Pochodnia", 5, "", 0.5), flint, rations(6)],
  },
  "class:lotr": {
    choices: [
      weaponChoice([
        weaponOption("dwa_sztylety", "2x sztylet", [
          weapon("Sztylet", "melee", "1d6+1/20 PER", 0.5, 2),
        ]),
        weaponOption("miecz_dwureczny", "Miecz dwuręczny", [twoHandedSword]),
        weaponOption(
          "sztylet_kusza",
          "Sztylet + kusza jednoręczna + 30 bełtów",
          [
            weapon("Sztylet", "melee", "1d6+1/20 PER", 0.5),
            weapon("Kusza jednoręczna", "ranged", "1d6+1/20 PER", 1),
            item("Bełt", 30, "", 0.02),
          ],
        ),
      ]),
    ],
    items: [item("Wytrych", 1, "", 0.2), rope, rations(4)],
  },
  "class:kaplan": {
    choices: [],
    items: [
      staff,
      item("Święty wisiorek", 1, "naszyjnik; +3 losowa cecha", 0.25),
      item("Pochodnia", 4, "", 0.5),
      rations(4),
    ],
  },
  "class:mnich": {
    choices: [],
    items: [
      weapon("Broń drzewcowa dwuręczna", "melee", "1d10+1/10 STR", 2.5),
      armor("Napierśnik", "Tułów", 1, 1.2, "skóra"),
      armor("Nogawice", "Nogi", 0.5, 0.6, "skóra"),
      flint,
      rations(5),
    ],
  },
  "class:druid": {
    choices: [],
    items: [
      staff,
      item(
        "Znak lasu",
        1,
        "talizman; +2 losowej statystyki, +2 losowej statystyki",
        0.25,
      ),
      flint,
      rations(6),
    ],
  },
  "class:szaman": {
    choices: [
      weaponChoice([
        weaponOption("maczuga_dwureczna", "Maczuga dwuręczna", [
          weapon("Maczuga dwuręczna", "melee", "1d10+1/10 STR", 3),
        ]),
        weaponOption("topor_talizman", "Topór jednoręczny + Talizman wody", [
          oneHandedAxe,
          item("Talizman wody", 1, "talizman; +1 Energii", 0.25),
        ]),
      ]),
    ],
    items: [armor("Napierśnik", "Tułów", 1.25, 2, "lekki pancerz"), rations(5)],
  },
  "class:czarnoksieznik": {
    choices: [],
    items: [
      staff,
      item("Serce Impa", 1, "talizman; +2 Życia, +2 losowej statystyki", 0.25),
      item(
        "Fiolka z krwią Eredara",
        1,
        "zużywalne; zwiększa szansę na sukces twoich zdolności o 20 i ich obrażenia o 2 na 5 tur",
        0.25,
      ),
      rations(4),
    ],
  },
  "class:mag": {
    choices: [],
    items: [
      staff,
      item("Mniejsza Mikstura Energii", 1, "", 0.25),
      armor("Szata", "Tułów", 0.75, 0.4, "tkanina"),
      rations(4),
    ],
  },
  "class:majster": {
    choices: [
      weaponChoice([
        weaponOption("mlot_dwureczny", "Młot dwuręczny", [
          weapon("Młot dwuręczny", "melee", "1d10+1/10 STR", 3),
        ]),
        weaponOption(
          "bron_palna_dwureczna",
          "Broń palna dwuręczna + 30 pocisków",
          [
            weapon("Broń palna dwuręczna", "ranged", "1d8+1/10 PER", 2),
            item("Pocisk + Proch na 1 strzał", 30, "", 0.02),
          ],
        ),
      ]),
    ],
    items: [
      armor("Skórzana Kurtka", "Tułów", 1, 1.2, "skóra"),
      item("Żółty Proch", 8),
      item("Części", 1, "o wartości 50 srebra"),
      rations(4),
    ],
  },
};

export type StarterKitSelections = Partial<Record<string, string>>;

/** First option of every choice: the wizard's initial selection. */
export const getInitialStarterKitSelections = (
  kit: ClassStarterKit | null,
): StarterKitSelections =>
  Object.fromEntries(
    (kit?.choices ?? []).map((choice) => [
      choice.choiceId,
      choice.options[0]?.optionId ?? "",
    ]),
  );

/** Items for the chosen options plus the fixed list, in handbook order. */
export const resolveStarterKitItems = (
  kit: ClassStarterKit,
  selections: StarterKitSelections,
): StarterKitItem[] =>
  [
    ...kit.choices.flatMap(
      (choice) =>
        choice.options.find(
          (option) => option.optionId === selections[choice.choiceId],
        )?.items ??
        choice.options[0]?.items ??
        [],
    ),
    ...kit.items,
  ].map((entry) => ({ ...entry }));
