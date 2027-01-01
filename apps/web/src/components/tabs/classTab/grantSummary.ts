/**
 * Why: short labels for what a path option or talent grants ("+4 STR", "Parada (2)", "Dostęp do
 * Księgi Powietrza"), read from the handbook grant data (`HANDBOOK_GRANTS`), so the
 * class tab and the level-up dialog show the same effects the engine applies.
 * Use in: the class tab's path level and talent cards and the pick dialog.
 * Keep out: rules (domain/engine) and the full text (shown from the ability-text index).
 */
import {
  handbookAbility,
  handbookSchool,
} from "@/domain/abilities/handbookAbilities";
import {
  type ActiveChoice,
  type WalkResult,
  handbookGrantsFor,
  talentAlternativeFor,
} from "@/domain/engine/handbookGrants";
import { handbookNameOf } from "@/domain/engine/handbookUnlocks";
import { signed as withSign } from "@/lib/signed";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import {
  ARMOR_SLOT_LOCATIVE,
  type ChoiceOptionGrant,
  type DerivedStat,
  GRANT_CHARACTERISTICS,
  type Grant,
  type GrantCondition,
  type GrantPointPool,
  type GrantResource,
  type GrantScale,
  type GrantScaleSource,
  type PoolGrant,
  SITUATIONS,
  choiceKey,
} from "@wrpg/handbook";

export interface GrantSummary {
  label: string;
  /** Set when the grant gives (or may give) an ability: the card shows its text on hover. */
  abilityId?: string;
}

const RESOURCE_LABEL: Record<GrantResource, string> = {
  health: "maks. Zdrowia",
  energy: "maks. Energii",
  stamina: "maks. Kondycji",
  preparationPoints: "Punktów Przygotowania",
  triumph: "maks. Triumfu",
  runicPower: "maks. Mocy Runicznej",
};

const GIVEN_RESOURCE: Record<PoolGrant["resource"], string> = {
  energy: "Energia",
  rage: "Gniew",
  energyOrRage: "Energia lub Gniew",
  triumph: "Triumf",
  runicPower: "Moc Runiczna",
};

const POOL_LABEL: Record<GrantPointPool, string> = {
  generalPu: "PU",
  freeBasicPu: "PU na umiejętności podstawowe",
  battleSkillPu: "PU na umiejętności bojowe",
  advancedSkillPu: "PU na umiejętności zaawansowane",
  abilityPu: "PU na zdolności",
  alchemyRecipePu: "PU na receptury alchemiczne",
};

const signed = (amount: number) => withSign(amount).replace(".", ",");

const DERIVED_STAT_LABEL: Record<DerivedStat, string> = {
  criticalChance: "% do trafienia krytycznego",
  courage: " Odwagi",
  chargeDamage: " do obrażeń Szarży",
  chargeHit: " do trafienia Szarżą",
  maxLoad: " j. Obciążenia",
  magicSkills: " UM",
  resistance: " Odporności na Magię",
  blockChance: " do bloku",
  throwHit: " do trafienia bronią miotaną",
  shotHit: " do trafienia strzałem podstawowym",
  reactions: " do liczby reakcji",
  meleeHit: " do trafienia atakiem podstawowym",
  meleeDamage: " obrażeń ataku podstawowego",
  shotDamage: " obrażeń strzału podstawowego",
  enchantedDamage: " obrażeń broni z zaklęciem z Księgi Zaklinania",
};

const SCALE_LABEL: Partial<Record<GrantScaleSource, string>> = {
  level: "poziomu",
  madness: "Szaleństwa",
  magicalItems: "używanych przedmiotów magicznych",
  leatherPieces: "elementów pancerza ze skóry",
  baseCHA: "bazowej CHA",
  boughtRecipes: "wykupionych mikstur",
  clothPieces: "elementów pancerza z tkaniny",
  criticalChance: "szansy na trafienie krytyczne",
  movement: "zasięgu Ruchu",
};

/** "+4", or with a growing part "+1+1/15 SPT", "+3 za każdy poziom: Ukrycie", "+1 przy 40 SPT". */
const bonus = ({
  amount,
  per,
}: { amount: number; per?: GrantScale }): { value: string; tail: string } => {
  if (!per) return { value: signed(amount), tail: "" };
  const { of, every, times = 1, max, abilities } = per;
  const name = of.startsWith("skill:")
    ? getSkillNameByKey(of)
    : (SCALE_LABEL[of] ?? of);
  if (max === times)
    return { value: `+${max}`, tail: ` (przy ${every} ${name})` };
  if (every > 1 && times === 1 && !max)
    return {
      value: `${amount ? signed(amount) : ""}+1/${every} ${name}`,
      tail: "",
    };
  if (abilities?.formsOnly)
    return { value: signed(times), tail: " za każdą unikatową formę" };
  const each = of.startsWith("skill:")
    ? `za każdy poziom: ${name}`
    : every > 1
      ? `za każde ${every} ${name}`
      : of.startsWith("basicSkills")
        ? `za każdą z umiejętności podstawowych na poziomie ${of.slice(-1)}`
        : of === "boughtAbilities" || of === "knownAbilities"
          ? `za każdą ${of === "boughtAbilities" ? "wykupioną" : "poznaną"} zdolność${abilities?.activeOnly ? " aktywną" : ""}${abilities?.schoolIds ? ` (${abilities.schoolIds.map(schoolName).join(", ")})` : ""}`
          : `za każdy punkt ${name}`;
  return {
    value: `${amount ? signed(amount) : ""}+${times}`,
    tail: ` ${each}${max ? ` (maks. ${max})` : ""}`,
  };
};
const bonusLabel = (
  grant: { amount: number; per?: GrantScale },
  target: string,
): string => {
  const { value, tail } = bonus(grant);
  return `${value}${target}${tail}`;
};

const abilityName = (abilityId: string) =>
  handbookAbility(abilityId)?.name ?? abilityId;
const schoolName = (schoolId: string) =>
  handbookSchool(schoolId)?.name ?? schoolId;

const GEAR_LABEL: Partial<Record<NonNullable<GrantCondition["gear"]>, string>> =
  {
    twoShields: "z dwiema tarczami",
    shield: "z tarczą",
    noShield: "bez tarczy",
    staff: "z kosturem",
    hammer: "z młotem",
    twoHandedMelee: "z bronią dwuręczną do walki wręcz",
    bareChest: "bez pancerza na tułowiu",
    lightOrPlate: "z lekkim lub płytowym pancerzem",
    noLightArmor: "bez lekkiego pancerza",
    allMagical: "cały ekwipunek magiczny",
    allCloth: "tylko tkanina",
    allLeather: "tylko skóra",
  };
const shareLabel = ({
  of,
  below,
  upTo,
  from,
}: NonNullable<GrantCondition["share"]>): string => {
  const pool = of === "health" ? "Życia" : "Energii";
  const part = ([a, b]: readonly [number, number]) =>
    a === b ? "100%" : b === 100 ? `${a}%` : `${a}/${b}`;
  if (below) return `poniżej ${part(below)} ${pool}`;
  if (upTo) return `do ${part(upTo)} ${pool}`;
  return from ? `od ${part(from)} ${pool}` : pool;
};
const conditionSuffix = (when: GrantCondition | undefined): string => {
  const level = when?.level === undefined ? "" : ` (od ${when.level} poz.)`;
  const has =
    when?.has === undefined
      ? ""
      : ` (jeśli masz: ${handbookNameOf(when.has) ?? when.has})`;
  const gear = when?.gear;
  const on = when?.activeStance ?? when?.active;
  const stance = on ? ` (${abilityName(on)})` : "";
  const mount = when?.mounted ? " (na wierzchowcu)" : "";
  const advances =
    when?.advances === undefined ? "" : ` (Awanse: ${when.advances})`;
  // "land" is how a number reads by itself.
  const situation =
    when?.situation && when.situation !== "land"
      ? ` (${SITUATIONS[when.situation].charAt(0).toLowerCase()}${SITUATIONS[when.situation].slice(1)})`
      : "";
  const share = when?.share ? ` (${shareLabel(when.share)})` : "";
  return (
    level +
    has +
    stance +
    mount +
    share +
    advances +
    situation +
    (gear ? ` (${GEAR_LABEL[gear] ?? `w użyciu: ${abilityName(gear)}`})` : "")
  );
};

const summarizeEffect = (
  entryId: string,
  grant: Grant | ChoiceOptionGrant,
  picks: Readonly<Record<string, string>>,
): GrantSummary[] => {
  switch (grant.kind) {
    case "skillRank":
      return [{ label: `${getSkillNameByKey(grant.skillId)} (${grant.rank})` }];
    case "skillRankIncrease":
      return [
        { label: `${getSkillNameByKey(grant.skillId)} +${grant.levels} poz.` },
      ];
    case "skillChance":
      return [
        {
          label: `${getSkillNameByKey(grant.skillId)}: szansa ${bonusLabel(grant, "")}`,
        },
      ];
    case "ability":
      return [
        { label: abilityName(grant.abilityId), abilityId: grant.abilityId },
      ];
    case "abilityPoints": {
      if (grant.addTo)
        return [
          {
            label: bonusLabel(
              grant,
              ` PU do puli „${abilityName(grant.addTo)}”`,
            ),
          },
        ];
      const books = grant.schoolIds?.map(schoolName).join(", ");
      return [
        {
          label: bonusLabel(
            grant,
            ` PU na zdolności${grant.activeOnly ? " aktywne" : ""}${books ? `: ${books}` : ""}`,
          ),
        },
      ];
    }
    case "abilityLoss":
      return [{ label: `Utrata: ${abilityName(grant.abilityId)}` }];
    case "abilityChance":
      return [
        {
          label: `${grant.abilityId ? `${abilityName(grant.abilityId)}: szansa` : grant.strikeOnly ? "Szansa na sukces uderzeń" : "Szansa na sukces zdolności"} ${bonusLabel(grant, "")}`,
        },
      ];
    case "modifySchool":
      return [
        {
          label: grant.schoolId
            ? `Zmienia księgę: ${schoolName(grant.schoolId)}`
            : grant.books === "class"
              ? "Zmienia zdolności z ksiąg klasy"
              : grant.ofType === "totem"
                ? "Zmienia wszystkie totemy"
                : "Zmienia wszystkie zdolności",
        },
      ];
    case "abilityOrPoints":
      return [
        {
          label: `${abilityName(grant.abilityId)} (jeśli już masz: ${grant.amount} ${POOL_LABEL[grant.pool]})`,
          abilityId: grant.abilityId,
        },
      ];
    case "talentTree":
      return [{ label: "Drugie drzewko talentów do wyboru" }];
    case "talentOption":
      return [
        {
          label: `Talent ${grant.level} poz.: możesz wybrać ${grant.talentIds.map(abilityName).join(", ")}`,
        },
      ];
    case "talentAlternative": {
      const labels = talentAlternativeSummaries(entryId, picks).map(
        ({ label }) => label,
      );
      return [
        { label: `Zamiast talentu ${grant.level} poz.: ${labels.join(", ")}` },
      ];
    }
    case "talentLoss":
      return [
        {
          label: grant.levels
            .map((level) => `Bez talentu na poz. ${level}`)
            .join(", "),
        },
      ];
    case "choice": {
      const pick = picks[choiceKey(entryId, grant.id)];
      const picked = grant.options.find((option) => option.id === pick);
      if (picked) {
        const summaries = picked.grants.flatMap((inner) =>
          summarize(entryId, inner, picks),
        );
        // An option whose effects stay in the text has only its name.
        return summaries.length || !picked.label
          ? summaries
          : [{ label: picked.label }];
      }
      const labels = grant.options.map(
        (option) =>
          option.grants
            .flatMap((inner) => summarize(entryId, inner, picks))
            .map((summary) => summary.label)
            .join(", ") ||
          option.label ||
          option.id,
      );
      return [{ label: `Do wyboru: ${labels.join(" / ")}` }];
    }
    case "characteristic":
      return [{ label: bonusLabel(grant, ` ${grant.stat}`) }];
    case "characteristicChoice": {
      const pick = picks[choiceKey(entryId, grant.id)];
      return [
        {
          label: `${signed(grant.amount)} ${pick || "do wybranej Cechy"}`,
        },
      ];
    }
    case "resourceMax":
      return [
        { label: bonusLabel(grant, ` ${RESOURCE_LABEL[grant.resource]}`) },
      ];
    case "pool":
      return [
        {
          label: `${GIVEN_RESOURCE[grant.resource]}${grant.onlyWithout ? " (gdy jej nie masz)" : ""}: maks. ${grant.sameAsEnergy ? "jak Energia" : grant.formula}`,
        },
      ];
    case "destinyPoints":
      return [{ label: bonusLabel(grant, " Punkty Przeznaczenia") }];
    case "movement":
      return [
        {
          label: grant.fixed
            ? `Ruch ${grant.movement} / szarża ${grant.charge} / bieg ${grant.run}`
            : `Ruch ${signed(grant.movement)} / szarża ${signed(grant.charge)} / bieg ${signed(grant.run)}`,
        },
      ];
    case "speed":
      return [{ label: `Szybkość ${bonusLabel(grant, "")}` }];
    case "derivedStat": {
      const { stat, useHigherOf } = grant;
      const swap = useHigherOf
        ? `wyższa z cech ${useHigherOf.from} i ${useHigherOf.to}`
        : "";
      const label = bonusLabel(grant, DERIVED_STAT_LABEL[stat]);
      return [{ label: swap ? `${label}, ${swap}` : label }];
    }
    case "points":
      return [
        {
          label: `${signed(grant.amount)} ${POOL_LABEL[grant.pool]}${grant.perLevelUp ? " za każdy awans" : ""}`,
        },
      ];
    case "armor":
      return [
        {
          label: `Pancerz ${signed(grant.amount)}${grant.unlessArmorInSlot ? ` (bez pancerza na ${ARMOR_SLOT_LOCATIVE[grant.unlessArmorInSlot]})` : ""}`,
        },
      ];
    case "schoolAccess":
      return [
        {
          label: `Dostęp: ${schoolName(grant.schoolId)}${grant.maxCircle ? ` (do Kręgu ${grant.maxCircle === 1 ? "I" : "II"})` : ""}`,
        },
      ];
    case "schoolCircle":
      return [{ label: `${schoolName(grant.schoolId)}: Krąg III` }];
    case "schoolLoss":
      return [{ label: `Utrata: ${schoolName(grant.schoolId)}` }];
    case "schoolChance":
      return [
        {
          label: `${schoolName(grant.schoolId)}: szansa ${signed(grant.amount)}`,
        },
      ];
    case "alchemyFreeRecipes":
      return [
        {
          label: `${grant.count} ${grant.count === 1 ? "darmowa receptura" : "darmowe receptury"} (Krąg ${grant.circle})`,
        },
      ];
    case "modifyAbility":
      return [
        {
          label: grant.rename
            ? `${abilityName(grant.abilityId)} staje się: ${grant.rename}`
            : `Zmienia: ${abilityName(grant.abilityId)}`,
          abilityId: grant.abilityId,
        },
      ];
  }
};

const summarize = (
  entryId: string,
  grant: Grant | ChoiceOptionGrant,
  picks: Readonly<Record<string, string>>,
): GrantSummary[] => {
  const suffix = conditionSuffix(grant.when);
  return summarizeEffect(entryId, grant, picks).map((summary) => ({
    ...summary,
    label: summary.label + suffix,
  }));
};

/** The same bonus to every characteristic reads as one line, not nine. */
const mergeAllCharacteristics = (
  grants: readonly Grant[],
): readonly Grant[] => {
  const [first] = grants;
  const same = grants.filter(
    (grant) =>
      grant.kind === "characteristic" &&
      first?.kind === "characteristic" &&
      grant.amount === first.amount &&
      grant.per?.of === first.per?.of &&
      grant.per?.every === first.per?.every &&
      !grant.when,
  );
  return same.length === GRANT_CHARACTERISTICS.length ? same : [];
};

/** Effect labels of a path option or talent, choice picks applied. */
export const grantSummaries = (
  entryId: string,
  picks: Readonly<Record<string, string>> = {},
): GrantSummary[] => {
  const grants = handbookGrantsFor(entryId);
  const merged = mergeAllCharacteristics(grants);
  return grants.flatMap((grant) => {
    if (!merged.includes(grant)) return summarize(entryId, grant, picks);
    if (grant !== merged[0] || grant.kind !== "characteristic") return [];
    return [{ label: bonusLabel(grant, " do wszystkich Cech") }];
  });
};

/** Only the effects gained when this path option is selected in place of a talent. */
export const talentAlternativeSummaries = (
  entryId: string,
  picks: Readonly<Record<string, string>> = {},
): GrantSummary[] =>
  talentAlternativeFor(entryId)?.grants.flatMap((grant) =>
    summarize(entryId, grant, picks),
  ) ?? [];

export interface PickSlot {
  /** `choiceKey(entryId, choiceId)`: where the pick is saved (`character.grantChoices`). */
  key: string;
  label: string;
  options: Array<{ value: string; label: string }>;
  /** The stored pick. */
  pick: string | undefined;
}

/** One choice as a picker: "+N do Cechy" (any characteristic) or "Do wyboru". */
export const pickSlot = ({
  key,
  entryId,
  root,
  grant,
  pick,
}: ActiveChoice): PickSlot => {
  // A choice of an ability the entry gives names that ability.
  const owner = entryId === root.entryId ? "" : `${abilityName(entryId)}: `;
  const suffix = conditionSuffix(grant.when);
  if (grant.kind === "characteristicChoice")
    return {
      key,
      pick,
      label: `${owner}${signed(grant.amount)} do Cechy${suffix}`,
      options: GRANT_CHARACTERISTICS.map((stat) => ({
        value: stat,
        label: stat,
      })),
    };
  return {
    key,
    pick,
    label: `${owner}${owner ? "do wyboru" : "Do wyboru"}${suffix}`,
    options: grant.options.map((option) => ({
      value: option.id,
      label:
        option.grants
          .flatMap((inner) => summarize(entryId, inner, {}))
          .map((summary) => summary.label)
          .join(", ") ||
        option.label ||
        option.id,
    })),
  };
};

/**
 * The picks one of the character's entries asks for now: its active choices and those of the
 * abilities it gives. `walked` is the character's grant walk (level, owned entries, picks).
 */
export const pickSlotsOf = (
  walked: Pick<WalkResult, "choices">,
  entryId: string,
  alternative = false,
): PickSlot[] =>
  walked.choices
    .filter(
      ({ root }) =>
        root.entryId === entryId && Boolean(root.alternative) === alternative,
    )
    .map(pickSlot);
