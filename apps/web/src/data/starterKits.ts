/**
 * Why: class starting equipment ("Ekwipunek początkowy") as app data. The handbook prints each kit
 * only as prose in its class entry ("miecz dwuręczny lub topór jednoręczny + tarcza"), so the lists
 * live here, keyed by handbook class id. Weapon and armour stats come from the handbook's equipment tables.
 * Source: 10.1.0 class descriptions (pp. 50–56) and equipment tables (pp. 487–492).
 * Use in: the wizard preview and creation's equipment initializer.
 * A weight the handbook does not give stays 0.
 * The handbook allows the kit to be adjusted for the campaign, so creation
 * treats the whole kit as optional.
 */
import { inferGearType } from "@/domain/character/gear";
import { ruleNumber, tableRow, tableRows } from "@/lib/handbookRules";
import type { ClassId } from "@/types/enums";
import type { ArmorSlot, GearItem, GearType } from "@/types/schemas";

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

export type StarterKitItem = Omit<GearItem, "id"> & {
  /** What the wizard's list says when the item's own notes are too long for it. */
  listNote?: string;
};

const item = (
  name: string,
  count = 1,
  notes = "",
  weight = 0,
  type: GearType = inferGearType(name),
): StarterKitItem => ({ name, type, count, weight, notes });

const rations = (days: number) =>
  item(`Prowiant na ${days} dni`, 1, "", days / 10);

const weapon = (
  name: string,
  type: GearType,
  damage: string,
  weight: number,
  count = 1,
  notes = "",
  /** The weapon's own effect, too long for the wizard's list. */
  effects = notes,
): StarterKitItem => ({
  ...item(name, count, effects, weight, type),
  damage,
  listNote: notes,
});

const WEAPON_TABLES = {
  oneHanded: { id: "table:bronie_jednoreczne", type: "melee" },
  twoHanded: { id: "table:bronie_dwureczna", type: "melee" },
  thrown: { id: "table:bronie_miotane_1", type: "thrown" },
  rangedOneHanded: {
    id: "table:bronie_zasiegowa_jednoreczna_2",
    type: "ranged",
  },
  rangedTwoHanded: { id: "table:bronie_zasiegowa_dwureczna_2", type: "ranged" },
} as const;

/** A weapon with the damage, weight and effect of its handbook row (`row`: the row's name when the kit's differs). */
const tableWeapon = (
  table: keyof typeof WEAPON_TABLES,
  name: string,
  { count = 1, notes = "", row = name } = {},
): StarterKitItem => {
  const { id, type } = WEAPON_TABLES[table];
  const stats = tableRow(id, row);
  return weapon(
    name,
    type,
    // The tables print "d6+1/20 STR"; the sheet's dice have a count.
    stats.Obrażenia!.replace(/^d/, "1d"),
    ruleNumber(stats.Waga),
    count,
    notes,
    stats["Efekty dodatkowe"]?.trim() || notes,
  );
};

const ARMOR_TABLES = {
  "lekki pancerz": "table:pancerz_lekki",
  skóra: "table:pancerz_skorzany",
  tkanina: "table:pancerz_z_tkaniny",
} as const;

/** Ordinary armour with the value and weight the handbook gives its material and slot. */
const armor = (
  name: string,
  slot: ArmorSlot,
  material: keyof typeof ARMOR_TABLES,
): StarterKitItem => {
  const table = ARMOR_TABLES[material];
  const weight = ruleNumber(tableRow(table, slot).Waga);
  const armorValue = ruleNumber(
    tableRow(`${table}_wartosci_na_element_ekwipunku`, slot).Zwyczajny,
  );
  return {
    ...item(name, 1, material, weight, "armor"),
    slot,
    armorKind:
      material === "tkanina"
        ? "cloth"
        : material === "skóra"
          ? "leather"
          : "light",
    armorValue,
  };
};

const twoHandedSword = tableWeapon("twoHanded", "Miecz dwuręczny");
const oneHandedAxe = tableWeapon("oneHanded", "Topór jednoręczny");
const shieldRow = tableRows("table:tarcze_3").find(([name]) =>
  name?.startsWith("Tarcza ("),
);
if (!shieldRow) throw new Error("Missing starter shield");
const shieldChance = ruleNumber(shieldRow[0]);
const shield = {
  ...weapon(
    "Tarcza",
    "shield",
    "",
    ruleNumber(shieldRow[2]),
    1,
    `${shieldChance}% na Blok`,
    "",
  ),
  blockChance: shieldChance,
};
const staff = tableWeapon("twoHanded", "Kostur", { notes: "+5 UM" });
const chainmail = armor("Kolczuga", "Tułów", "lekki pancerz");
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
            tableWeapon("thrown", "Oszczep", { count: 3 }),
          ]),
          weaponOption("topory_do_rzucania", "5x Topór do rzucania", [
            tableWeapon("thrown", "Topór do rzucania", {
              count: 5,
              row: "Topór do miotania",
            }),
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
          tableWeapon("oneHanded", "Maczuga jednoręczna"),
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
          tableWeapon("twoHanded", "Dzida dwuręczna", {
            row: "Broń drzewcowa dwuręczna",
          }),
        ]),
        weaponOption("luk_strzaly", "Łuk + 40 strzał", [
          tableWeapon("rangedTwoHanded", "Łuk"),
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
          tableWeapon("oneHanded", "Sztylet", { count: 2 }),
        ]),
        weaponOption("miecz_dwureczny", "Miecz dwuręczny", [twoHandedSword]),
        weaponOption(
          "sztylet_kusza",
          "Sztylet + kusza jednoręczna + 30 bełtów",
          [
            tableWeapon("oneHanded", "Sztylet"),
            tableWeapon("rangedOneHanded", "Kusza jednoręczna"),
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
      tableWeapon("twoHanded", "Broń drzewcowa dwuręczna"),
      armor("Napierśnik", "Tułów", "skóra"),
      armor("Nogawice", "Nogi", "skóra"),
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
          tableWeapon("twoHanded", "Maczuga dwuręczna"),
        ]),
        weaponOption("topor_talizman", "Topór jednoręczny + Talizman wody", [
          oneHandedAxe,
          item("Talizman wody", 1, "talizman; +1 Energii", 0.25),
        ]),
      ]),
    ],
    items: [armor("Napierśnik", "Tułów", "lekki pancerz"), rations(5)],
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
      {
        ...item("Mniejsza Mikstura Energii", 1, "", 0.25),
        alchemyId: "recipe:mniejsza_mikstura_energii",
      },
      armor("Szata", "Tułów", "tkanina"),
      rations(4),
    ],
  },
  "class:majster": {
    choices: [
      weaponChoice([
        weaponOption("mlot_dwureczny", "Młot dwuręczny", [
          tableWeapon("twoHanded", "Młot dwuręczny"),
        ]),
        weaponOption(
          "bron_palna_dwureczna",
          "Broń palna dwuręczna + 30 pocisków",
          [
            tableWeapon("rangedTwoHanded", "Broń palna dwuręczna"),
            item("Pocisk + Proch na 1 strzał", 30, "", 0.02),
          ],
        ),
      ]),
    ],
    items: [
      armor("Skórzana Kurtka", "Tułów", "skóra"),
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
