/**
 * Why: v1 records and saves v2/v3 store path and talent decisions by v1 option id; save v4 and the
 * engine use handbook ids. This pure mapping reads only the frozen id map
 * (`idMap.generated.json` › pathOptions, talents) and the handbook level-up index, never the
 * deleted v1 rule data:
 * - A v1 path option maps to its handbook option(s); only those at a level with a choice are
 *   stored (a level without one gives all of its options anyway).
 * - v1 "+N do wybranej Cechy" picks (`selectedParameters`, by parameter id) become grant choice
 *   picks of the mapped options' `characteristicChoice` grants, in the same order (parameter ids
 *   sort like the slots: `selectedCharacteristicA` → `a`).
 * - A v1 talent maps to its handbook talent.
 * Anything without a handbook counterpart is returned in `unmapped` (the caller keeps it and
 * reports it), never dropped silently.
 * Use in: the v3→v4 migration step and the v1 reader (domain/engine/inputs.ts). Keep out: storage,
 * engine calls, UI.
 */
import { handbookGrantsFor } from "@/domain/engine/handbookGrants";
import { mapV1Id, mapV1PathOption } from "@/domain/engine/idMap/idMap";
import {
  pathLevelEntry,
  pathLevelIdOfOption,
} from "@/domain/engine/progression";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type {
  V1PathDecisionRecord,
  V1TalentDecisionRecord,
} from "@/types/v1Decisions";
import { choiceKey } from "@wrpg/handbook";

/** A v1 decision with no handbook counterpart. */
export interface UnmappedV1Decision {
  kind: "pathOption" | "pathCharacteristic" | "talent";
  /** `<pathId>/<optionId>`, `<pathId>/<optionId>:<parameterId>` or `<classId>/<optionId>`. */
  v1Id: string;
  level: number;
  /** The v1 pick (a characteristic id) for a `pathCharacteristic`. */
  value?: string;
}

export interface MappedV1Decisions {
  pathOptionIds: string[];
  talentIds: string[];
  /** `characteristicChoice` picks by `choiceKey(entryId, id)`. */
  grantChoices: Record<string, string>;
  unmapped: UnmappedV1Decision[];
}

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);

const hasChoice = (optionId: string) => {
  const levelId = pathLevelIdOfOption(optionId);
  return levelId ? pathLevelEntry(levelId)?.choose !== undefined : false;
};

/** Maps v1 path and talent decision records to handbook ids (pure). */
export const mapV1Decisions = (
  pathDecisionHistory: readonly V1PathDecisionRecord[] = [],
  talentDecisionHistory: readonly V1TalentDecisionRecord[] = [],
): MappedV1Decisions => {
  const result: MappedV1Decisions = {
    pathOptionIds: [],
    talentIds: [],
    grantChoices: {},
    unmapped: [],
  };
  const records = [...pathDecisionHistory].sort((a, b) => a.level - b.level);
  for (const record of records) {
    for (const selected of record.selectedOptions ?? []) {
      const v1Id = `${record.pathId}/${selected.optionId}`;
      const mapped = mapV1PathOption(record.pathId, selected.optionId) ?? [];
      if (mapped.length === 0) {
        result.unmapped.push({ kind: "pathOption", v1Id, level: record.level });
        continue;
      }
      for (const optionId of mapped)
        if (hasChoice(optionId) && !result.pathOptionIds.includes(optionId))
          result.pathOptionIds.push(optionId);
      const slots = mapped.flatMap((entryId) =>
        handbookGrantsFor(entryId).flatMap((grant) =>
          grant.kind === "characteristicChoice"
            ? [choiceKey(entryId, grant.id)]
            : [],
        ),
      );
      const parameters = Object.keys(selected.selectedParameters ?? {}).sort();
      parameters.forEach((parameterId, index) => {
        const value = selected.selectedParameters[parameterId] ?? "";
        const slot = slots[index];
        if (slot && isCharacteristic(value)) result.grantChoices[slot] = value;
        else if (value)
          result.unmapped.push({
            kind: "pathCharacteristic",
            v1Id: `${v1Id}:${parameterId}`,
            level: record.level,
            value,
          });
      });
    }
  }
  const tiers = [...talentDecisionHistory].sort((a, b) => a.tier - b.tier);
  for (const record of tiers) {
    const v1Id = `${record.classId}/${record.selectedOption?.optionId}`;
    const talentId = mapV1Id("talents", v1Id);
    if (!talentId) {
      result.unmapped.push({ kind: "talent", v1Id, level: record.tier });
      continue;
    }
    if (!result.talentIds.includes(talentId)) result.talentIds.push(talentId);
  }
  return result;
};
