import type {
  CompanionAbility,
  CompanionBlock,
  CompanionStatKey,
} from "@/types/companions";
/**
 * The handbook's creatures as companion stat blocks: one set of keys and one way of writing values
 * ("Odwaga" 45 and 45%, "9j." and "7 j.", "lekki" and "Lekki" are the same thing in the book).
 * Used by the companions tab, its pickers and the wiki's mount table. The wiki entry itself keeps the book's words.
 * Keep out: a character's own companions (companionStats.ts) and React.
 */
import { CHARACTERISTICS, type Characteristic, type Size } from "@/types/enums";
import {
  CREATURE_VARIANTS,
  HANDBOOK_ENTRIES,
  type HandbookEntry,
  STANDING_THINGS,
  type StandingKind,
  stripLinks,
} from "@wrpg/handbook";

type CreatureEntry = Extract<HandbookEntry, { kind: "creature" }>;

export type MountGroup = "Podstawowe" | "Elitarne" | "Przyzywane";

export interface CatalogCreature {
  id: string;
  name: string;
  /** Handbook section ("Żywiołaki"), without its numbering. */
  group: string;
  page: number;
  image?: string;
  /** Abilities that call it, as the book lists them. */
  summonedBy?: string;
  block: CompanionBlock;
  mount?: { group: MountGroup; role: string; price?: string };
  /** A thing put up by an ability (totem, station…), not a living creature. */
  standing?: StandingKind;
  /** The creature whose stat block this one shares; its own entry holds only what is different. */
  like?: string;
}

/** Raised from a dead mount, whose numbers it builds on. */
export const UNDEAD_MOUNT_ID = "creature:kosciany_wierzchowiec";

const CREATURES = HANDBOOK_ENTRIES.filter(
  (entry): entry is CreatureEntry => entry.kind === "creature",
);

const STAT_LABELS: Record<string, CompanionStatKey> = {
  Życie: "health",
  Pancerz: "armor",
  Unik: "dodge",
  Parada: "parry",
  Paradę: "parry",
  Wytrzymałość: "endurance",
  Koncentracja: "focus",
  Koncentrację: "focus",
  Spostrzegawczość: "perception",
  Ukrycie: "stealth",
  Odwaga: "courage",
  "Akcje reakcji": "reactions",
  "Akcja reakcji": "reactions",
  Kondycja: "stamina",
  Udźwig: "capacity",
  "Najcięższy pancerz": "heaviestArmor",
};
const SUMMONED_BY = /^Przywo\p{L}+ przez$/u;
/** The bestiary's word for an unnamed trait. */
const UNNAMED = "Cecha";
const DAMAGE_LABEL = /^Obrażenia(?: \(atak podstawowy\)| \(zwarcie\))?$/;
const HIT_LABEL = /^Szansa na trafienie \((?:walka wręcz|atak podstawowy)\)$/;
const BASIC_ATTACK = /^Atak(?:i)? podstawowy/;

export const HEAVIEST_ARMORS = [
  "Tkanina",
  "Skórzany",
  "Lekki",
  "Płytowy",
] as const;

const capitalize = (text: string) =>
  text.charAt(0).toLocaleUpperCase("pl") + text.slice(1);

const normalizeValue = (key: CompanionStatKey, raw: string): string => {
  const value = stripLinks(raw).trim();
  if (key === "heaviestArmor")
    return (
      HEAVIEST_ARMORS.find((armor) =>
        value.toLocaleLowerCase("pl").includes(armor.toLocaleLowerCase("pl")),
      ) ?? value
    );
  if (key === "capacity") return value.replace(/(\d)\s*j\.?$/, "$1 j.");
  if (key === "reactions") return value.replace(/^(\d+)x$/, "$1");
  if (key === "stamina" && value === "niewyczerpana") return "∞";
  if (key === "courage" && value === "pewna") return "pewne";
  return value.replace(/^(\d+)\s*%$/, "$1");
};

/** "1 złota moneta", "4 złote monety" and "75 srebrnych monet" as "1 złota", "4 złota", "75 srebra". */
const shortPrice = (price: string) =>
  price
    .replace(/\s*monet\p{L}*$/u, "")
    .replace(/złot\p{L}+/u, "złota")
    .replace(/srebrn\p{L}+/u, "srebra");

const ONE_LABEL: Record<string, string> = {
  Paradę: "Parada",
  Koncentrację: "Koncentracja",
  "Akcja reakcji": "Akcje reakcji",
};

/** A stat line of the wiki's block, labelled and written the same way for every creature. */
export const tidyCreatureStat = (
  label: string,
  value: string,
): [string, string] => {
  const short = label.replace(/^Szansa na /, "");
  const key = STAT_LABELS[short];
  if (label === "Standardowa cena") return ["Cena", shortPrice(value)];
  if (!key) return [label, value];
  return [
    ONE_LABEL[short] ?? short,
    // Cross-links stay clickable.
    value.includes("[[") ? value : normalizeValue(key, value),
  ];
};

const SIZE_WORD = /\((Mały|Średni|Duży)\)/;

/** Order of the sizes the book names in any gender ("duża", "Duży"); undefined when it names none. */
export const sizeRank = (size: string): number | undefined => {
  const word = size.toLocaleLowerCase("pl");
  if (/ogromn/.test(word)) return 5;
  if (/bardzo\s+duż/.test(word)) return 4;
  if (/duż/.test(word)) return 3;
  if (/średni/.test(word)) return 2;
  if (/bardzo\s+mał|malutk/.test(word)) return 0;
  if (/mał/.test(word)) return 1;
  return undefined;
};
export const riderSizeRank: Record<Size, number> = {
  Mały: 1,
  Średni: 2,
  Duży: 3,
};

/** Lines of prose: "- Name: text" is an ability with a name, "Udźwig: 7 j." a stat line. */
const readText = (
  text: string,
  stats: CompanionBlock["stats"],
): CompanionAbility[] =>
  stripLinks(text)
    .split("\n")
    .map((line) => line.replace(/^[-•]\s*/, "").trim())
    .filter(Boolean)
    .flatMap((line) => {
      const [, label = "", value = ""] =
        /^([^:.]{2,48}):\s*(.+)$/.exec(line) ?? [];
      if (SUMMONED_BY.test(label)) return [];
      const key = STAT_LABELS[label];
      if (key) {
        stats[key] ??= normalizeValue(key, value);
        return [];
      }
      return [
        label
          ? { name: label, text: capitalize(value) }
          : { name: "", text: line },
      ];
    });

/** Some entries list the basic attack or a stat both in the table and among the actions. */
const distinctAbilities = (
  abilities: readonly CompanionAbility[],
  attack: string | undefined,
): CompanionAbility[] =>
  abilities.filter(
    ({ name, text }, index) =>
      text !== attack &&
      abilities.findIndex(
        (other) => other.name === name && other.text === text,
      ) === index,
  );

const readBlock = (entry: CreatureEntry): CompanionBlock => {
  const stats: CompanionBlock["stats"] = {};
  const characteristics: CompanionBlock["characteristics"] = {};
  const notes: CompanionAbility[] = [];
  let damage = "";
  let hit = "";
  for (const [rawLabel, raw] of Object.entries(entry.stats ?? {})) {
    const value = stripLinks(raw).trim();
    if (!value || value === "-" || rawLabel.startsWith("[")) continue;
    if (rawLabel === "Standardowa cena" || SUMMONED_BY.test(rawLabel)) continue;
    if (CHARACTERISTICS.includes(rawLabel as Characteristic)) {
      characteristics[rawLabel as Characteristic] = value;
      continue;
    }
    if (/^Zasięg ruchu$/i.test(rawLabel)) {
      const [, ranges = value, note] = /^(.*?)\s*\[(.+)\]$/.exec(value) ?? [];
      const [move, charge, run] = ranges.split("/").map((part) => part.trim());
      // "-" is a kind of movement the creature lacks.
      if (move && move !== "-") stats.move = move;
      if (charge && /^[+-]?\d/.test(charge)) stats.charge = charge;
      if (run && /^[+-]?\d/.test(run)) stats.run = run;
      if (note) {
        const [name = "", text = ""] = note.split(/:\s*/);
        notes.push({ name: capitalize(name), text });
      }
      continue;
    }
    if (BASIC_ATTACK.test(rawLabel)) {
      stats.attack = value;
      continue;
    }
    if (DAMAGE_LABEL.test(rawLabel)) {
      damage = value;
      continue;
    }
    if (HIT_LABEL.test(rawLabel)) {
      hit = value;
      continue;
    }
    const key = STAT_LABELS[rawLabel.replace(/^Szansa na /, "")];
    if (key) stats[key] ??= normalizeValue(key, value);
    else notes.push({ name: rawLabel, text: value });
  }
  if (damage)
    stats.attack ??= [damage, hit && `${hit}%`].filter(Boolean).join(", ");

  const abilities: CompanionAbility[] = [];
  for (const action of entry.actions ?? []) {
    const text = capitalize(stripLinks(action.text).trim());
    if (!stats.attack && BASIC_ATTACK.test(action.name)) stats.attack = text;
    else if (!SUMMONED_BY.test(action.name))
      abilities.push({
        name: action.name === UNNAMED ? "" : action.name,
        text,
      });
  }
  abilities.push(...readText(entry.text ?? "", stats), ...notes);
  for (const child of HANDBOOK_ENTRIES) {
    if (child.kind === "ability" && child.parentId === entry.id)
      abilities.push({
        name: child.name,
        text: capitalize(stripLinks(child.text ?? "")),
      });
  }
  const size =
    SIZE_WORD.exec(entry.type ?? "")?.[1] ??
    entry.size?.replace(/\s+/g, " ") ??
    "";
  return {
    type: (entry.type ?? "").replace(SIZE_WORD, "").trim(),
    // "malutka: -15 do szansy na trafienie"
    size: capitalize(size.split(":")[0]!.trim()),
    stats,
    characteristics,
    abilities: distinctAbilities(abilities, stats.attack),
  };
};

const SUMMONED_MOUNTS = [
  "creature:niebianski_wierzchowiec",
  "creature:ponury_rumak",
  UNDEAD_MOUNT_ID,
];

const mountOf = (
  entry: CreatureEntry,
  block: CompanionBlock,
): CatalogCreature["mount"] => {
  const price = entry.stats?.["Standardowa cena"];
  const shared = price ? { price: shortPrice(price) } : {};
  if (SUMMONED_MOUNTS.includes(entry.id))
    return { group: "Przyzywane", role: "Przyzywany" };
  if (entry.group === "PODSTAWOWE WIERZCHOWCE")
    return {
      group: "Podstawowe",
      role: /niebojowy/i.test(block.type) ? "Niebojowy" : "Bojowy",
      ...shared,
    };
  if (entry.group === "ELITARNE WIERZCHOWCE")
    return {
      group: "Elitarne",
      role: /ciężki/i.test(block.type) ? "Elitarny ciężki" : "Elitarny lekki",
      ...shared,
    };
  return undefined;
};

const groupName = (group: string | undefined, mount: unknown): string => {
  if (mount) return "Wierzchowce";
  return group?.replace(/^\d+\.\s*/, "") ?? "Inne istoty";
};

export const CATALOG_CREATURES: readonly CatalogCreature[] = CREATURES.map(
  (entry) => {
    const block = readBlock(entry);
    const mount = mountOf(entry, block);
    const summonedBy =
      Object.entries(entry.stats ?? {}).find(([label]) =>
        SUMMONED_BY.test(label),
      )?.[1] ?? entry.actions?.find(({ name }) => SUMMONED_BY.test(name))?.text;
    return {
      id: entry.id,
      name: entry.name,
      group: groupName(entry.group, mount),
      page: entry.page,
      ...(entry.images?.[0] ? { image: entry.images[0].src } : {}),
      ...(summonedBy ? { summonedBy: stripLinks(summonedBy) } : {}),
      block,
      ...(mount ? { mount } : {}),
    };
  },
);

const STANDING_GROUPS: Record<StandingKind, string> = {
  totem: "Totemy",
  station: "Mechanizmy",
  statue: "Statuetki",
  other: "Przywołane",
};
/** Totems, stations and the like: called only from their ability, so no list to pick from has them. */
const STANDING: readonly CatalogCreature[] = HANDBOOK_ENTRIES.flatMap(
  ({ id, name, page }) => {
    const thing = STANDING_THINGS[id];
    return thing
      ? [
          {
            id,
            name: thing.name ?? name.replace(/^Mechanizm: /, ""),
            group: STANDING_GROUPS[thing.kind],
            page,
            standing: thing.kind,
            block: {
              type: "",
              size: capitalize(thing.size ?? ""),
              stats: {
                health: String(thing.health),
                ...(thing.armor ? { armor: String(thing.armor) } : {}),
              },
              characteristics: {},
              abilities: [],
            },
          },
        ]
      : [];
  },
);

/** Creatures described only by another one ("o tych samych statystykach"): called only from their ability too. */
const VARIANTS: readonly CatalogCreature[] = HANDBOOK_ENTRIES.flatMap(
  ({ id, page }) => {
    const variant = CREATURE_VARIANTS[id];
    const like = CATALOG_CREATURES.find((it) => it.id === variant?.of);
    if (!variant || !like) return [];
    const { name, move, charge, ability } = variant;
    return [
      {
        id,
        name,
        group: like.group,
        page,
        like: like.id,
        block: {
          ...like.block,
          stats: { ...like.block.stats, move, charge },
          abilities: [
            ability,
            ...like.block.abilities.map((it) => ({
              ...it,
              text: it.text.replaceAll(like.name, name),
            })),
          ],
        },
      },
    ];
  },
);

const BY_ID = new Map(
  [...CATALOG_CREATURES, ...STANDING, ...VARIANTS].map((entry) => [
    entry.id,
    entry,
  ]),
);
export const getCatalogCreature = (id: string | undefined) =>
  id ? BY_ID.get(id) : undefined;

export type CatalogMount = CatalogCreature & {
  mount: NonNullable<CatalogCreature["mount"]>;
};

const MOUNT_GROUPS: readonly MountGroup[] = [
  "Podstawowe",
  "Elitarne",
  "Przyzywane",
];
/** Mounts in the book's order, summoned ones last. */
export const CATALOG_MOUNTS: readonly CatalogMount[] = CATALOG_CREATURES.filter(
  (creature): creature is CatalogMount => Boolean(creature.mount),
).sort(
  (a, b) =>
    MOUNT_GROUPS.indexOf(a.mount.group) - MOUNT_GROUPS.indexOf(b.mount.group),
);

/** Living mounts a bone mount can be raised from. */
export const LIVING_MOUNTS = CATALOG_MOUNTS.filter(
  ({ mount }) => mount.group !== "Przyzywane",
);

/** A druid's own shape, not a creature at their side. */
const SHAPE_ID = "creature:forma_drzewca:forma_drzewca";

/** Creatures an ability calls, then the bestiary (tamed beasts, the GM's gifts). */
export const CATALOG_SUMMONS: readonly CatalogCreature[] =
  CATALOG_CREATURES.filter(({ id, mount }) => !mount && id !== SHAPE_ID);
