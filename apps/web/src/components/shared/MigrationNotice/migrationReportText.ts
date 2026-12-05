import KNOWN_V1_ABILITY_EDITS from "@/domain/save/knownV1AbilityEdits.json";
/**
 * Why: turns v1 → v2 migration report items (#35) into Polish sentences for
 * the player: what the item is, what happened to it, and that nothing was
 * lost (the value is kept, now derived from the rules, or in the v1 backup).
 * Use in: MigrationNotice only.
 * Keep out: migration logic (domain/save/migrateV1.ts).
 */
import { getAbilityCatalogEntryById } from "@/lib/abilityCatalog";
import { SKILL_REFERENCE_BY_KEY } from "@/lib/skillReferenceData";
import type { MigrationReportItem } from "@/types/saveMigration";

/** Name of the rule that now shows a dropped v1 edit ("Symbioza"). */
const coveredByName = (sourceId: string): string =>
  KNOWN_V1_ABILITY_EDITS.edits.find((edit) => edit.coveredBy === sourceId)
    ?.coveredByName ?? sourceId;

const RESOURCE_LABEL: Record<string, string> = {
  health: "Maks. Zdrowie",
  energy: "Maks. Energia",
  stamina: "Maks. Wytrzymałość",
  preparationPoints: "Punkty Przygotowania",
  destinyPoints: "Punkty Przeznaczenia",
  classResource: "Zasób klasowy",
};

const POINTS_LABEL: Record<string, string> = {
  generalPu: "PU ogólne",
  freeBasicPu: "Darmowe PU podstawowe",
  alchemyRecipePu: "PU na receptury",
};

const FIELD_LABEL: Record<string, string> = {
  name: "nazwa",
  description: "opis",
  isPassive: "pasywność",
  puCost: "koszt PU",
};

const skillName = (key: string) => SKILL_REFERENCE_BY_KEY.get(key)?.name ?? key;

const abilityName = (abilityId: string) =>
  getAbilityCatalogEntryById(abilityId)?.name ?? abilityId;

const signed = (value: MigrationReportItem["oldValue"]) =>
  typeof value === "number" && value > 0 ? `+${value}` : String(value ?? "—");

/** A readable name of the thing a report item is about. */
export const reportItemLabel = (item: MigrationReportItem): string => {
  const { id } = item;
  if (item.kind === "skillRanksAssumedBought") return skillName(id);
  if (item.kind === "legacyAbility") return abilityName(id);
  if (item.kind === "abilityDerived" || item.kind === "abilityOverride") {
    const cut = id.lastIndexOf(":");
    const field = id.slice(cut + 1);
    return `${abilityName(id.slice(0, cut))} (${FIELD_LABEL[field] ?? field})`;
  }
  if (item.kind === "classResourceMaxReplaced")
    return RESOURCE_LABEL.classResource as string;
  const parts = id
    .replace(/^v1:(hand-edit|equipment-temporary|equipment):/, "")
    .split(":");
  const [head, rest] = [parts[0] ?? id, parts.slice(1).join(":")];
  if (head === "characteristic" || head === "skill" || head === "chance") {
    if (head === "characteristic") return rest;
    return head === "chance" ? `${skillName(rest)} (szansa)` : skillName(rest);
  }
  if (head === "resourceMax") return RESOURCE_LABEL[rest] ?? rest;
  if (head === "points") return POINTS_LABEL[rest] ?? rest;
  if (head === "armor") return "Pancerz";
  return RESOURCE_LABEL[head] ?? head;
};

/** What happened to the item, in Polish, always saying nothing was lost. */
export const reportItemText = (item: MigrationReportItem): string => {
  const { oldValue, newValue, detail } = item;
  switch (item.kind) {
    case "skillRanksAssumedBought":
      return `ranga ${detail?.rank ?? oldValue} (bez zmian), poziomy kupione za PU: ${detail?.levelsBought ?? newValue}`;
    case "legacyAbility":
      return "zachowana jako dawna zdolność (podręcznik jej nie przyznaje)";
    case "legacyGrant":
      return item.action === "keptAsCustomGrant"
        ? `ranga ${oldValue} zachowana jako własne przyznanie (podręcznik daje ${newValue})`
        : `stary zapis: ${oldValue}, podręcznik: ${newValue}; różnica zachowana jako modyfikator`;
    case "handEdit":
      return detail?.effectiveMax !== undefined
        ? `ręczna zmiana ${signed(oldValue)} zachowana jako modyfikator; maksimum teraz: ${detail.effectiveMax}`
        : `ręczna zmiana ${signed(oldValue)} zachowana jako modyfikator`;
    case "equipment":
      return `${signed(oldValue)} zachowane jako modyfikator z ekwipunku`;
    case "classResourceMaxReplaced":
      return `stare maksimum ${oldValue} – teraz wyliczane z zasad`;
    case "abilityDerived":
      return item.detail?.coveredBy
        ? `Twój opis wpisywał ręcznie zmiany z „${coveredByName(item.detail.coveredBy)}” – karta pokazuje je teraz sama (stary tekst jest w kopii sprzed migracji)`
        : "Twoja zmiana była taka sama jak wynik z zasad – teraz wyliczana z zasad";
    case "abilityOverride":
      return item.id.endsWith(":description")
        ? "Twój opis przeniesiony do notatki przy zdolności (karta pokazuje tekst z zasad)"
        : `Twoja zmiana (${oldValue}) przeniesiona do notatki przy zdolności`;
    case "unresolvedChoice":
      return `nie udało się odczytać „${oldValue}” – wartość jest w kopii sprzed migracji`;
    case "staleTabWrite":
      return "zapis ze starszej karty przeniesiono ponownie; poprzedni zachowano w kopii";
  }
};
