import type { SituationId } from "./situations.ts";
/**
 * Why: engine rule data (#35 "Grants rebuilt from choices"): what a race, origin, class, path
 * option, talent or ability gives a character, as data instead of prose. Hand-curated in
 * content files, exposed as HANDBOOK_GRANTS (src/catalog.ts, keyed by entry id) and checked
 * against each entry's text by scripts/grant-checks.ts.
 * Use in: the character engine (apps/web/src/domain/engine) and the handbook validator.
 * Keep out: grant kinds without an engine consumer and effects that depend on combat state.
 *
 * Grants can depend on level, owned entries and stored picks. Unlocks and modifications use
 * source order (see below).
 * - Grants are never applied or undone: the engine reads the grants of the choices the character
 *   has now. Losing a choice drops its grants; PU on levels they covered comes back via refunds.
 * - `skillRank` covers levels 1..rank. Several sources don't add up: the highest rank wins.
 * - `skillRankIncrease` adds free levels on top of everything else (grants and bought levels):
 *   each fills the lowest level that is neither granted nor bought, so it never covers (refunds) a
 *   bought level, and it may go past the PU purchase cap (only the skill's maximum stops it).
 *   Several increases add up.
 * - `skillChance` adds a flat bonus to the skill's success chance ("+5 do szansy na „Unik”"). Only
 *   standing bonuses count. Several sources add up.
 * - `choice` gives the grants of the one option the player picked; no pick, no grants (the
 *   engine reports it as pending).
 * - Numeric bonuses (`characteristic`, `characteristicChoice`, `resourceMax`, `destinyPoints`,
 *   `movement`, `speed`, `points`, `armor`, `derivedStat`): standing bonuses only. Several sources add up. `characteristicChoice` is "+N do wybranej Cechy": the pick (a characteristic id) is
 *   stored under `choiceKey(entryId, id)` like a choice; no pick, no bonus (pending).
 * - `derivedStat`: a standing change of a number with its own formula (`DERIVED_STATS`).
 * - `pool`: a resource the entry gives, with its own maximum (top-level only).
 * - `per` on a bonus: the part that grows with another number of the sheet ("1+1/15 SPT").
 * - `abilityOrPoints`: the ability, or PU when the character already owns it (see the type).
 * - `ability`: the entry gives that ability, so the ability's own grants reach the character
 *   through it. On a race or origin it mirrors the handbook's parentage exactly (every child
 *   ability, nothing else; the validator checks both ways), and such an ability counts only through
 *   its race or origin, never through some other ownership. On a class, path option or talent the
 *   text must name the ability ("Otrzymujesz zdolność „Pocisk Błyskawic”").
 * - Unlocks and ability modifications: see the section below `Grant`.
 * - `schoolChance`: a standing bonus to the success chance of every ability of one book ("Zwiększa
 *   szansę na sukces wszystkich zdolności typu Oręża o 5"). Several sources add up.
 */
import type {
  AbilityMechanics,
  AbilitySummon,
  CastTime,
  Cooldown,
  EntryKind,
  ResourceId,
} from "./types.ts";

/** "Atletyka (1 i 2)" → rank 2. */
export interface SkillRankGrant {
  kind: "skillRank";
  /** Handbook skill id (`skill:<slug>`). */
  skillId: string;
  rank: number;
  /**
   * First level the grant itself gives (default 1). A path's "Parada (2)" builds on the level 1
   * the class gives: `rank: 2, firstRank: 2`. Only starting duplicate refunds read it; the
   * resulting rank is `rank` either way.
   */
  firstRank?: number;
}

/** "+1 poziom umiejętności „Majsterkowanie”", "rośnie na poziom wyżej" → levels 1. */
export interface SkillRankIncreaseGrant {
  kind: "skillRankIncrease";
  skillId: string;
  levels: number;
}

/** "Zwiększa szansę na „Spostrzegawczość” o 5" → amount 5. Standing bonuses only. */
export interface SkillChanceGrant {
  kind: "skillChance";
  skillId: string;
  amount: number;
  per?: GrantScale;
}

/** The level an ability given with every "Awans" counts as gained at. */
export const ALL_ADVANCES = -100;

/** An ability or talent given by the entry. On a race or origin it must be a child ability. */
export interface AbilityGrant {
  kind: "ability";
  /** Handbook ability or talent id. */
  abilityId: string;
  /** "Awanse liczą się dopiero od poziomu 8mego postaci", "wraz z efektami wszystkich „Awansów”". */
  advancesFrom?: number | "all";
}

/** "X lub Y": one option, picked by the player and stored under `choiceKey(entryId, id)`. */
export interface ChoiceGrant {
  kind: "choice";
  /** Slug, unique within the entry. */
  id: string;
  options: GrantChoiceOption[];
}

export interface GrantChoiceOption {
  /** Slug, unique within the choice; what the save stores. */
  id: string;
  /** Shown name; needed when the option's effects stay text (no grants to describe it). */
  label?: string;
  /** No nested choices. */
  grants: ChoiceOptionGrant[];
}

/** Handheld rewards, identified by the entry that grants them. */
export const GEAR_REWARDS = [
  "pathOption:wojownik:pogromca:1:harpun",
  "pathOption:wojownik:karczemny_awanturnik:1:ulubiony_kufel",
  "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni",
  "pathOption:mag:mag_dalaranu:1:ksiega_zaklec",
  "talent:czarnoksieznik:5:grymuar",
] as const;
export type GearRewardId = (typeof GEAR_REWARDS)[number];
export const MAGICAL_REWARDS: ReadonlySet<GearRewardId> = new Set<GearRewardId>(
  [
    "pathOption:wojownik:pogromca:1:harpun",
    "pathOption:wojownik:karczemny_awanturnik:1:ulubiony_kufel",
    "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni",
  ],
);
export const GEAR_CONDITIONS = [
  ...GEAR_REWARDS,
  "shield",
  "noShield",
  "twoShields",
  "staff",
  "hammer",
  "twoHandedMelee",
  "bareChest",
  "lightOrPlate",
  "noLightArmor",
  "allMagical",
  "allCloth",
  "allLeather",
] as const;
/** `one` is held for good once the character has `by`: „Złamanie Klątwy Ciała” leaves the mage in the titans' form. */
export const PERMANENT_FORMS: readonly { one: string; by: string }[] = [
  {
    one: "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
    by: "pathOption:mag:dziedzic_tytanow:22:zlamanie_klatwy_ciala",
  },
];
export type GearCondition = (typeof GEAR_CONDITIONS)[number];

/** All supplied fields must hold for the grant to apply. */
export interface GrantCondition {
  minRage?: number;
  /** Handbook ability selected as the character’s current stance. */
  activeStance?: string;
  /**
   * Handbook ability switched on with its "use" button and not yet run out: a form, or a strengthening that works on
   * the character itself. One cast on "wybraną istotę" is never here: the sheet does not know on whom it is.
   */
  active?: string;
  /** "poniżej 1/2 maksymalnego Życia", "Poziom Energii 67% i wyższy": how full the pool is, as fractions. */
  share?: {
    of: "health" | "energy";
    below?: readonly [number, number];
    upTo?: readonly [number, number];
    from?: readonly [number, number];
  };
  /** The character sits on a mount. */
  mounted?: true;
  /** Checked against worn armour and equipment marked in use. */
  gear?: GearCondition;
  level?: number;
  /** "Awanse (5)": how many levels ago the character gained this entry, at least. */
  advances?: number;
  /** Holds only "w locie", "w ukryciu"…: the sheet lists it beside the number (./situations.ts). */
  situation?: SituationId;
  /** An entry passed to the grant walk, or a bought ability id. */
  has?: string;
  /** None of these entries, as `has` would find them ("jeśli posiadasz Mistrzostwo tylko w jednym Żywiole"). */
  lacks?: readonly string[];
  pick?: { key: string; option: string };
  /** The key has a stored pick different from option. */
  notPick?: { key: string; option: string };
}

type Conditional<T> = T & { when?: GrantCondition };

/** The grant kinds allowed inside a choice option. */
export type ChoiceOptionGrant = Conditional<
  SkillGrant | StatGrant | AbilityGrant | UnlockGrant | ModifySchoolGrant
>;

/** The grant kinds that change a skill (allowed inside a choice option). */
export type SkillGrant =
  | SkillRankGrant
  | SkillRankIncreaseGrant
  | SkillChanceGrant;

export type Grant =
  | ChoiceOptionGrant
  | Conditional<AbilityOrPointsGrant | ChoiceGrant | ModifyAbilityGrant>
  | PoolGrant
  | TalentProgressionGrant
  | TalentTreeGrant;

/**
 * "Daje dostęp do Drzewka talentów Łowcy Demonów": the talents of one more tree can be picked at each talent level.
 * The tree is named by the owner of its tiers. Only on abilities bought from a book, top-level.
 */
export interface TalentTreeGrant {
  kind: "talentTree";
  /** The `parentId` of its tiers in the index: a path, or the class id of a tree of its own. */
  tree: string;
  when?: never;
}

/** A path option can change the choices at a talent level. These grants are top-level only. */
export type TalentProgressionGrant = (
  | {
      kind: "talentOption";
      level: number;
      talentIds: string[];
      replaces?: string;
    }
  | { kind: "talentAlternative"; level: number; grants: ChoiceOptionGrant[] }
  | { kind: "talentLoss"; levels: number[] }
) & { when?: never };

/**
 * "otrzymujesz talent „Częsty Konsument” (jeśli już go posiadasz, otrzymujesz zamiast tego
 * +2 PU)": the ability (or talent), or the points when the character already owns it. Judged
 * when the option is gained: owned means bought, or given by another source gained at the same
 * level or earlier (a talent picked at a lower tier, an earlier grant). Several of these for one
 * ability resolve in source order, so the second one gives the points.
 */
export interface AbilityOrPointsGrant {
  kind: "abilityOrPoints";
  /** Handbook ability or talent id. */
  abilityId: string;
  pool: GrantPointPool;
  amount: number;
}

// ---------------------------------------------------------------------------------------------
// Unlocks and ability modifications (#35 "Grants rebuilt from choices", unlocks area).
//
// - `schoolAccess`: the character may buy abilities of a book ("zyskujesz dostęp do Księgi X").
//   `maxCircle` 1 or 2 when the text limits it ("dostęp do 1-wszego Kręgu"); omitted = circles I
//   and II, the normal reach of a book. Circle III always needs a `schoolCircle` grant.
//   TODO(rules): the handbook never says how far a bare "dostęp do Księgi X" reaches; read as I–II
//   like a class's own books.
// - `schoolCircle`: circle III of a book becomes buyable ("pozwala na wykupienie zdolności Kręgu
//   III"); it does not give access to a book the character can't use.
// - `schoolLoss`: the character loses a book ("traci dostęp do Księgi X"), including a class book.
//   Access and loss apply in source order (creation, then path levels and talent tiers by level):
//   a later source that gives the book back wins ("Cień Mgły" restores "Mistrzostwo Cieni").
//   Set `refund: true` to record a lost book eligible for a refund.
// - `abilityLoss`: removes earlier grants of a named ability; a later grant restores it.
// - `abilityPoints`: restricted ability PU pools, optionally scoped by book, circle or active type.
// - `alchemyFreeRecipes`: recipes of one alchemy circle learned for free ("2 wybrane mikstury
//   1-wszego Kręgu"). Several sources add up. Cooking recipes are not alchemy and stay text.
// - `modifyAbility`: a standing change to one ability the character may own: mechanics `ops`, a
//   display `rename` ("„Forma Kota” zmienia się w Formę Kobry") and a verbatim `note` from the
//   source text that the sheet shows under the ability (decision 6 of #35). A transformation
//   ("X zmienia się w Y") is a `rename` plus the new ability's whole `text` (curated prose), so the
//   sheet shows the new ability, not the old text with a note. Only standing changes are data;
//   effects such as "po użyciu…" and "w tej turze…" stay text.
//   `words` changes what the ability's text prints where no op has a field for it, so the card never contradicts the
//   note; here `abilityId` may also be a path option or a talent, and the text need not name it.
// - `modifySchool`: the same mechanics ops and/or verbatim note for every owned ability of a book (or, with
//   `books`, of all books or the class's own).
//   Op order: all `set*` ops first, in source order, so on a conflict (two sets of one field) the
//   later source wins (creation < path level / talent tier by level, then pick order;
//   TODO(rules): the handbook has no precedence rule, this is the literal "now it is X" reading);
//   then cost conversions, then all `add*` ops, each in source order. A cost op on an ability
//   whose base cost the parser could not read (no `mechanics.cost`) is reported as unapplied.
//   Setting a cost resource to 0 removes it. Removal: modifications are rebuilt from the current
//   choices, so dropping the choice drops its modification; nothing is ever written back.
//   A note-only `modifyAbility` is allowed: a change the mechanics type has no field for (a
//   duration: "Trwałe Trucizny") is shown as its verbatim note.
// - `schoolChance` and `abilityChance`: standing bonuses to the success chance of a book's
//   abilities or all abilities, respectively. Amounts add up across sources.
// ---------------------------------------------------------------------------------------------

/** "zyskujesz dostęp do Księgi Harpunnika", "dostęp do 1-wszego Kręgu Księgi X" → maxCircle 1. */
export interface SchoolAccessGrant {
  kind: "schoolAccess";
  /** Handbook book id (`abilitySchool:<slug>`). */
  schoolId: string;
  maxCircle?: 1 | 2;
}

/** "pozwala na wykupienie zdolności Kręgu III księgi Furii". */
export interface SchoolCircleGrant {
  kind: "schoolCircle";
  schoolId: string;
  circle: 3;
}

/** "traci dostęp do Księgi Protekcji". */
export interface SchoolLossGrant {
  kind: "schoolLoss";
  schoolId: string;
  refund?: true;
}

/** "2 wybrane mikstury 1-wszego Kręgu" → circle 1, count 2. */
export interface AlchemyFreeRecipesGrant {
  kind: "alchemyFreeRecipes";
  circle: 0 | 1 | 2 | 3;
  count: number;
}

/** "Zwiększa szansę na sukces wszystkich zdolności typu Oręża o 5" → amount 5. */
export interface SchoolChanceGrant {
  kind: "schoolChance";
  /** Handbook book id (`abilitySchool:<slug>`). */
  schoolId: string;
  amount: number;
}

export interface AbilityPointsGrant {
  kind: "abilityPoints";
  /** May be 0 with `per`. */
  amount: number;
  per?: GrantScale;
  schoolIds?: string[];
  maxCircle?: 1 | 2;
  activeOnly?: true;
  availableBooksOnly?: true;
  addTo?: string;
  exceptAbilityIds?: string[];
}

export interface AbilityLossGrant {
  kind: "abilityLoss";
  abilityId: string;
}

/** "+10 do szansy na sukces wszystkich zdolności"; with `abilityId`, of that one ability only. */
export interface AbilityChanceGrant {
  kind: "abilityChance";
  strikeOnly?: true;
  abilityId?: string;
  amount: number;
  per?: GrantScale;
}

/**
 * One book, or with `books` every ability of the character ("wszystkich twoich zdolności") or of their own
 * class's books ("z twojej pierwotnej klasy"). An ability it does not change (a passive has no range) does not show it.
 */
export type ModifySchoolGrant = {
  kind: "modifySchool";
  /** Only abilities of this type ("zdolności typu Pocisk"); `totem`: the ones that call a totem, by their name. */
  ofType?: "pocisk" | "strzał" | "uderzenie" | "totem";
  ops?: AbilityMechanicsOp[];
  note?: string;
} & (
  | { schoolId: string; books?: never }
  | { schoolId?: never; books: "all" | "class" }
);

export type UnlockGrant =
  | AbilityPointsGrant
  | AbilityLossGrant
  | AbilityChanceGrant
  | SchoolAccessGrant
  | SchoolCircleGrant
  | SchoolLossGrant
  | SchoolChanceGrant
  | AlchemyFreeRecipesGrant;

/** One change to an ability's `AbilityMechanics` (cost per resource, cooldown, range, cast time). */
export type AbilityMechanicsOp =
  /** "Usuwa koszt Energii" → amount 0 (removes the resource from the cost). */
  | { op: "setCost"; resource: ResourceId; amount: number }
  /** "kosztują Gniew zamiast Energii, o tej samej wartości". */
  | { op: "convertCost"; from: ResourceId; to: ResourceId }
  /** "koszt rośnie o 1 Mocy Runicznej" → +1; "spada o 1 Energii" → -1. Never below 0. */
  | { op: "addCost"; resource: ResourceId; amount: number; minimum?: number }
  /** "Orzeźwienia można teraz użyć raz na 5 tur"; null removes the cooldown. */
  | { op: "setCooldown"; cooldown: Cooldown | null }
  /** "czas odnowienia skraca się o 1 turę" → -1, in the cooldown's own unit. */
  | { op: "addCooldown"; every: number }
  /** "Zasięg zdolności to 100 j." (base only; a characteristic scale is dropped). */
  | { op: "setRange"; base: number }
  /** "zwiększa zasięg zdolności „Defibrylacja” o 5 j." → base + 5 (scale kept). */
  | { op: "addRange"; amount: number; per?: GrantScale }
  /** "czas rzucania zostaje skrócony do 0,5 tury". */
  | { op: "setCastTime"; castTime: CastTime }
  /** "zadają dodatkowo 1d6 obrażeń", "obrażenia rosną o 1": added to the formula the ability prints. */
  | { op: "addValue"; value: AbilityValue; formula: string }
  /** "obrażenia rosną do 1d8+1/15 INT". */
  | { op: "setValue"; value: AbilityValue; formula: string };

/** The formulas an ability prints as a field of its own: damage, healing, shield. */
export const ABILITY_VALUES = ["damage", "healing", "shield"] as const;
export type AbilityValue = (typeof ABILITY_VALUES)[number];
/** The labels the handbook prints them under. */
export const ABILITY_VALUE_LABELS: Record<AbilityValue, readonly string[]> = {
  damage: ["Obrażenia"],
  healing: ["Wartość leczenia", "Leczenie"],
  shield: ["Wartość osłony", "Wartość Osłony"],
};

export interface ModifyAbilityGrant {
  kind: "modifyAbility";
  /** Handbook ability id (`ability:<school>:<slug>`). */
  abilityId: string;
  ops?: AbilityMechanicsOp[];
  /** Display name while the modification applies; the id (and the save) stay the ability's. */
  rename?: string;
  /**
   * The ability's whole prose while the modification applies, for a transformation that turns it
   * into another ability ("„Forma Kota” zmienia się w Formę Kobry"): the sheet shows it instead of
   * the handbook text. Curated: the base text rewritten with the source's sentences, without the
   * stat lines (cost, cast time…: they stay the base ability's, changed by `ops`). Needs `rename`;
   * replaces `note` (the change is part of the text).
   */
  text?: string;
  /** Verbatim excerpt of the source text, shown under the ability. */
  note?: string;
  /**
   * Words printed in the ability (prose, a stat line, a transformation's text) that this entry makes untrue: "1d4
   * prawdziwych obrażeń" of Jad Węża once the glands make it 1d6. `ops` change what has a field of its own.
   */
  words?: readonly WordChange[];
  /** Whom the ability calls now, in place of its own `summons`; the phrases are those after `words`. */
  summons?: readonly AbilitySummon[];
}

export interface WordChange {
  was: string;
  now: string;
}

/**
 * Shape of ENGINE_ABILITY_INDEX (src/catalog.ts): what the engine needs of abilities.
 */
export interface EngineAbilityIndex {
  /** `effectiveMechanics()` of every ability, talent and path option that has any. */
  mechanics: Record<string, AbilityMechanics>;
  /** Names of the entries grants give or modify. */
  names: Record<string, string>;
}

/** Entry kinds whose texts are scanned for book access/loss wording (completeness check). */
export const UNLOCK_ENTRY_KINDS: readonly EntryKind[] = [
  "race",
  "origin",
  "class",
  "pathOption",
  "talent",
];

/** Entry kinds whose `ability` grants list their child abilities. */
export const ABILITY_GRANT_ENTRY_KINDS: readonly EntryKind[] = [
  "race",
  "origin",
];

/** One explained skill mention: "skill:wyczucie_aury (3)", or "skill:x (+)" for an increase. */
export const mentionKey = (skillId: string, rank?: number): string =>
  `${skillId} (${rank ?? "+"})`;

/** Shape of HANDBOOK_GRANTS (src/catalog.ts). */
export interface HandbookGrants {
  /** Grants by entry id. */
  grants: Record<string, Grant[]>;
  /**
   * Skill rank mentions that were reviewed and are not grants (a requirement, a condition, another
   * creature's skill…): per entry, the reason and the exact mentions (`mentionKey()`). The
   * validator fails on any mention that is neither granted nor listed here, and on a listed one
   * the text no longer has.
   */
  notGrants: Record<string, { reason: string; mentions: string[] }>;
  /**
   * Entries whose text speaks of book access ("dostęp do Księgi…", "wykupienie zdolności Kręgu…",
   * "traci dostęp") but that have no `schoolAccess`/`schoolCircle`/`schoolLoss` grant on purpose
   * (conditional, a choice too open to model, a book the handbook doesn't define…): per entry,
   * the reason. The validator fails on any such entry that is neither granted nor listed.
   */
  unlockNotGrants?: Record<string, string>;
  /**
   * Entries whose text gives a named ability ("Otrzymujesz zdolność „X”") but that have no `ability` grant on
   * purpose: per entry, the reason. The validator fails on any other such entry.
   */
  abilityNotGrants?: Record<string, string>;
}

/** Entry kinds that can give a character something. */
export const GRANT_ENTRY_KINDS: readonly EntryKind[] = [
  "race",
  "origin",
  "class",
  "pathOption",
  "talent",
  "ability",
];

/** Where a choice pick is stored: "class:lowca/advanced_skill". */
export const choiceKey = (entryId: string, choiceId: string): string =>
  `${entryId}/${choiceId}`;

// ---------------------------------------------------------------------------------------------
// Numeric bonuses (#35 "Grants rebuilt from choices", characteristics and resources area).
// Kept apart from the skill and ability kinds above so parallel work on other kinds merges
// cleanly. Checked by scripts/grant-checks.ts (`statGrantIssues`).
// ---------------------------------------------------------------------------------------------

/**
 * Characteristics a grant can raise: the sheet's nine, including WS and BS (the handbook's
 * `Characteristic` type lists only the ones its formulas use).
 */
export const GRANT_CHARACTERISTICS = [
  "WS",
  "BS",
  "STR",
  "AGY",
  "STA",
  "INT",
  "SPT",
  "CHA",
  "PER",
] as const;
export type GrantCharacteristic = (typeof GRANT_CHARACTERISTICS)[number];

/** The numbers of the sheet a bonus can grow with. */
export type GrantScaleSource =
  | GrantCharacteristic
  | "level"
  /** Punkty Szaleństwa. */
  | "madness"
  /** Used magical items, counting a stack once. */
  | "magicalItems"
  /** Worn pieces of leather armour. */
  | "leatherPieces"
  /** CHA from creation and development, without bonuses. */
  | "baseCHA"
  /** Alchemy recipes paid for with PU. */
  | "boughtRecipes"
  /** Worn pieces of cloth armour. */
  | "clothPieces"
  /** Szansa na trafienie krytyczne, bonuses included. */
  | "criticalChance"
  /** Zasięg Ruchu, bonuses included. */
  | "movement"
  /** How many basic skills have at least this rank. */
  | "basicSkillsAt3"
  | "basicSkillsAt5"
  /** How many abilities from books the character bought with PU ("za każdą wykupioną zdolność"). */
  | "boughtAbilities"
  /** …or has in any way ("za każdą poznaną zdolność"). */
  | "knownAbilities"
  /** Rank of a skill. */
  | `skill:${string}`;

/** Which abilities a scale counts; every field given must hold. */
export interface AbilityFilter {
  /** Abilities called "Forma …" that transform the character, from any source; no other field narrows them. */
  formsOnly?: true;
  schoolIds?: string[];
  exceptSchoolIds?: string[];
  activeOnly?: true;
}

/**
 * The growing part of a bonus, added to its `amount`: `times` for every full `every` of `of`, at
 * most `max`. "1+1/15 SPT" is amount 1 and per { of: "SPT", every: 15 }; "+3 CHA za każdy poziom
 * „Ukrycia”" is per { of: "skill:ukrycie", every: 1, times: 3 }; "kiedy osiągniesz 40 SPT, +1" is
 * per { of: "SPT", every: 40, max: 1 }. A characteristic that grows with another one reads it
 * without what other growing bonuses add, so two of them never feed each other.
 */
export interface GrantScale {
  of: GrantScaleSource;
  every: number;
  times?: number;
  max?: number;
  /** Only with `boughtAbilities` and `knownAbilities`. */
  abilities?: AbilityFilter;
}

/** "+2 STA", "-2 AGY", "zwiększa Siłę (STR) o 4", "rośnie o 5+1/5 SPT". */
export interface CharacteristicGrant {
  kind: "characteristic";
  stat: GrantCharacteristic;
  /** Negative for a penalty; may be 0 with `per`. */
  amount: number;
  per?: GrantScale;
}

/** "+2 do wybranej Cechy": the player picks the characteristic (stored as its id). */
export interface CharacteristicChoiceGrant {
  kind: "characteristicChoice";
  /** Slug, unique within the entry ("a", "b", "c" for "+2 do trzech wybranych Cech"). */
  id: string;
  amount: number;
}

/**
 * Maximum of a resource. `triumph` is a warrior's Triumf ("Zwiększa bazową wartość Triumfu o 1"). Ids stay English, like `ResourceId`.
 */
export const GRANT_RESOURCES = [
  "health",
  "energy",
  "stamina",
  "preparationPoints",
  "triumph",
  "runicPower",
] as const;
export type GrantResource = (typeof GRANT_RESOURCES)[number];

/** "+2 Energii", "zwiększa maksymalne Życie o 4", "+1 Punkt Przygotowania". */
export interface ResourceMaxGrant {
  kind: "resourceMax";
  resource: GrantResource;
  /** Negative for a penalty ("-1 Życia", "Zmniejsza maksymalną Energię o 4"). */
  amount: number;
  per?: GrantScale;
}

/** Resources an entry can give; `resourceMax` only raises one the character already has. */
export const POOL_RESOURCES = [
  "energy",
  "rage",
  "triumph",
  "runicPower",
] as const;
export type PoolResource = (typeof POOL_RESOURCES)[number];

/**
 * "zyskujesz również zasoby Energii. Twoja Energia jest równa 5+1/5 poziomu": the resource itself. Every class has
 * Energia without one. Of several grants of one resource the character has one maximum, never a sum; which one is
 * decided in apps/web › domain/engine/pools.ts.
 */
export interface PoolGrant {
  kind: "pool";
  /** `energyOrRage`: "Energię lub Gniew (w zależności od obecnie posiadanego zasobu)", the one the character lacks. */
  resource: PoolResource | "energyOrRage";
  /** The maximum word for word as the text gives it; the engine counts it from these words. */
  formula: string;
  /** "Maksymalna ilość Energii to maksymalna ilość Gniewu": `formula` is that sentence. */
  sameAsEnergy?: true;
  /** "Energia wojownika zamienia się w Gniew": the class that loses its own Energia for this. */
  replacesEnergyOf?: string;
  /** "Jeśli nie masz zasobu Energii": gives way to every other source. */
  onlyWithout?: true;
  /** "nie masz wartości Punktów Życia": hits and healing go to this pool, and it comes before any other Energia. */
  replacesHealth?: true;
  when?: never;
}

/** "+1 Punkt Przeznaczenia", "otrzymujesz 1 dodatkowy Punkt Przeznaczenia". */
export interface DestinyPointsGrant {
  kind: "destinyPoints";
  amount: number;
  per?: GrantScale;
}

/** "zwiększa zasięg ruchów o +1/+1/+2": Ruch / Szarża / Bieg, in units. */
export interface MovementGrant {
  kind: "movement";
  movement: number;
  charge: number;
  run: number;
  /** "zasięg ruchów to 5/7/12": these are the ranges themselves, whatever else would change them. */
  fixed?: true;
}

/** "zwiększa Szybkość o 3". */
export interface SpeedGrant {
  kind: "speed";
  amount: number;
  per?: GrantScale;
}

/**
 * PU pools. `generalPu`: "+1 PU", "Otrzymujesz 2 PU"; `freeBasicPu`: PU for basic skills;
 * `battleSkillPu` / `advancedSkillPu`: PU for battle / advanced skills; `abilityPu`: PU for
 * abilities; `alchemyRecipePu`: PU for recipes of Księga Tajemnic Alchemicznych ("3 PU do
 * wydania na zawartość tejże księgi"), the sheet's alchemy pool. Use `abilityPoints` for
 * restricted ability PU.
 */
export const GRANT_POINT_POOLS = [
  "generalPu",
  "freeBasicPu",
  "battleSkillPu",
  "advancedSkillPu",
  "abilityPu",
  "alchemyRecipePu",
] as const;
export type GrantPointPool = (typeof GRANT_POINT_POOLS)[number];

export interface PointsGrant {
  kind: "points";
  pool: GrantPointPool;
  perLevelUp?: true;
  amount: number;
}

export const ARMOR_SLOTS = ["Głowa", "Tułów", "Ręce", "Nogi"] as const;
export type ArmorSlot = (typeof ARMOR_SLOTS)[number];
export const ARMOR_SLOT_LOCATIVE: Record<ArmorSlot, string> = {
  Głowa: "Głowie",
  Tułów: "Tułowiu",
  Ręce: "Rękach",
  Nogi: "Nogach",
};

/** "zwiększa Pancerz o 1": a standing armor bonus. Halves count ("+0,5 Pancerza"). */
export interface ArmorGrant {
  kind: "armor";
  amount: number;
  per?: GrantScale;
  /** "jeśli postać nie nosi elementu pancerza na Głowie": the sheet knows its armour slots. */
  unlessArmorInSlot?: ArmorSlot;
}

/**
 * Numbers of the sheet with a formula of their own, beside the characteristics: Odwaga, Szarża's damage, Maksymalne
 * Obciążenie, the chance of a critical hit and Umiejętności Magiczne (UM).
 */
export const DERIVED_STATS = [
  "courage",
  "chargeDamage",
  "chargeHit",
  "maxLoad",
  "criticalChance",
  "magicSkills",
  "resistance",
  "blockChance",
  "meleeHit",
  "shotHit",
  "throwHit",
  "reactions",
  "meleeDamage",
  "shotDamage",
  "enchantedDamage",
] as const;
export type DerivedStat = (typeof DERIVED_STATS)[number];

/** "+10 Odwagi", "Zwiększa szansę na trafienie krytyczne o 3%", "zwiększa UM o 1/3 INT". */
export type DerivedStatGrant = {
  kind: "derivedStat";
  amount: number;
} & (
  | {
      stat: "blockChance";
      averageShields?: true;
      /** "15/+5 szansy na blok": `amount` for one who could not block at all, `more` for one who already can. */
      more?: number;
      per?: GrantScale;
      useHigherOf?: never;
    }
  | {
      stat: Exclude<DerivedStat, "chargeDamage" | "courage" | "blockChance">;
      per?: GrantScale;
      useHigherOf?: never;
    }
  | {
      stat: "chargeDamage";
      per?: {
        of: GrantCharacteristic;
        every: number;
        times?: never;
        max?: never;
      };
      useHigherOf?: never;
    }
  | {
      stat: "courage";
      per?: GrantScale;
      useHigherOf?: { from: "SPT"; to: GrantCharacteristic };
    }
);

/** The numeric bonus kinds (allowed inside a choice option). */
export type StatGrant =
  | CharacteristicGrant
  | CharacteristicChoiceGrant
  | ResourceMaxGrant
  | DestinyPointsGrant
  | MovementGrant
  | SpeedGrant
  | PointsGrant
  | ArmorGrant
  | DerivedStatGrant;

export const STAT_GRANT_KINDS: readonly StatGrant["kind"][] = [
  "characteristic",
  "characteristicChoice",
  "resourceMax",
  "destinyPoints",
  "movement",
  "speed",
  "points",
  "armor",
  "derivedStat",
];

export const isStatGrant = (grant: { kind: string }): grant is StatGrant =>
  (STAT_GRANT_KINDS as readonly string[]).includes(grant.kind);
