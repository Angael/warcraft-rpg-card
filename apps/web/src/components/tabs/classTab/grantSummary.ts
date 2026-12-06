/**
 * Why: short labels for what a path option or talent grants ("+4 STR", "Parada (2)", "Dostęp do
 * Księgi Powietrza"), read from the handbook grant data (`@wrpg/handbook/grants.json`), so the
 * class tab and the level-up dialog show the same effects the engine applies.
 * Use in: the class tab's path level and talent cards and the pick dialog.
 * Keep out: rules (domain/engine) and the full text (shown from the ability-text index).
 */
import {
  handbookAbility,
  handbookSchool,
} from "@/domain/abilities/handbookAbilities";
import { handbookGrantsFor, skillKeyOf } from "@/domain/engine/handbookGrants";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import {
  type ChoiceOptionGrant,
  GRANT_CHARACTERISTICS,
  type Grant,
  type GrantPointPool,
  type GrantResource,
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
  classResource: "maks. zasobu klasy",
};

const POOL_LABEL: Record<GrantPointPool, string> = {
  generalPu: "PU",
  freeBasicPu: "PU na umiejętności podstawowe",
  battleSkillPu: "PU na umiejętności bojowe",
  advancedSkillPu: "PU na umiejętności zaawansowane",
  abilityPu: "PU na zdolności",
  alchemyRecipePu: "PU na receptury alchemiczne",
};

const signed = (amount: number) => `${amount >= 0 ? "+" : ""}${amount}`;
const skillName = (skillId: string) => {
  const key = skillKeyOf(skillId);
  return key ? getSkillNameByKey(key) : skillId;
};
const abilityName = (abilityId: string) =>
  handbookAbility(abilityId)?.name ?? abilityId;
const schoolName = (schoolId: string) =>
  handbookSchool(schoolId)?.name ?? schoolId;

const summarize = (
  entryId: string,
  grant: Grant | ChoiceOptionGrant,
  picks: Readonly<Record<string, string>>,
): GrantSummary[] => {
  switch (grant.kind) {
    case "skillRank":
      return [{ label: `${skillName(grant.skillId)} (${grant.rank})` }];
    case "skillRankIncrease":
      return [{ label: `${skillName(grant.skillId)} +${grant.levels} poz.` }];
    case "skillChance":
      return [
        {
          label: `${skillName(grant.skillId)}: szansa ${signed(grant.amount)}`,
        },
      ];
    case "ability":
      return [
        { label: abilityName(grant.abilityId), abilityId: grant.abilityId },
      ];
    case "abilityOrPoints":
      return [
        {
          label: `${abilityName(grant.abilityId)} (jeśli już masz: ${grant.amount} ${POOL_LABEL[grant.pool]})`,
          abilityId: grant.abilityId,
        },
      ];
    case "choice": {
      const pick = picks[choiceKey(entryId, grant.id)];
      const picked = grant.options.find((option) => option.id === pick);
      if (picked)
        return picked.grants.flatMap((inner) =>
          summarize(entryId, inner, picks),
        );
      const labels = grant.options.map((option) =>
        option.grants
          .flatMap((inner) => summarize(entryId, inner, picks))
          .map((summary) => summary.label)
          .join(", "),
      );
      return [{ label: `Do wyboru: ${labels.join(" / ")}` }];
    }
    case "characteristic":
      return [{ label: `${signed(grant.amount)} ${grant.stat}` }];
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
        { label: `${signed(grant.amount)} ${RESOURCE_LABEL[grant.resource]}` },
      ];
    case "destinyPoints":
      return [{ label: `${signed(grant.amount)} Punkty Przeznaczenia` }];
    case "movement":
      return [
        {
          label: `Ruch ${signed(grant.movement)} / szarża ${signed(grant.charge)} / bieg ${signed(grant.run)}`,
        },
      ];
    case "speed":
      return [{ label: `Szybkość ${signed(grant.amount)}` }];
    case "points":
      return [{ label: `${signed(grant.amount)} ${POOL_LABEL[grant.pool]}` }];
    case "armor":
      return [{ label: `Pancerz ${signed(grant.amount)}` }];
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

/** Effect labels of a path option or talent, choice picks applied. */
export const grantSummaries = (
  entryId: string,
  picks: Readonly<Record<string, string>> = {},
): GrantSummary[] =>
  handbookGrantsFor(entryId).flatMap((grant) =>
    summarize(entryId, grant, picks),
  );

export interface PickSlot {
  /** `choiceKey(entryId, choiceId)`: where the pick is saved (`character.grantChoices`). */
  key: string;
  label: string;
  options: Array<{ value: string; label: string }>;
}

/**
 * The picks a path option or talent needs once taken: "+N do wybranej Cechy" (any
 * characteristic) and grant choices ("Do wyboru: …").
 */
export const pickSlotsOf = (entryId: string): PickSlot[] =>
  handbookGrantsFor(entryId).flatMap((grant): PickSlot[] => {
    if (grant.kind === "characteristicChoice")
      return [
        {
          key: choiceKey(entryId, grant.id),
          label: `${signed(grant.amount)} do Cechy`,
          options: GRANT_CHARACTERISTICS.map((stat) => ({
            value: stat,
            label: stat,
          })),
        },
      ];
    if (grant.kind === "choice")
      return [
        {
          key: choiceKey(entryId, grant.id),
          label: "Do wyboru",
          options: grant.options.map((option) => ({
            value: option.id,
            label: option.grants
              .flatMap((inner) => summarize(entryId, inner, {}))
              .map((summary) => summary.label)
              .join(", "),
          })),
        },
      ];
    return [];
  });
