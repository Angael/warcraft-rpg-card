/**
 * Upgrades v1–v20 character saves to the current format. Loaded on demand by
 * persist.ts after it identifies an older record.
 */
import type { Character } from "@/types/character";
import type { MigrationReportItem } from "@/types/saveMigration";
import { migrateV1 } from "./migrateV1";
import { migrateV2ToV3 } from "./migrations/v2ToV3";
import { migrateV3ToV4 } from "./migrations/v3ToV4";
import { migrateV4ToV5 } from "./migrations/v4ToV5";
import { migrateV5ToV6 } from "./migrations/v5ToV6";
import { migrateV6ToV7 } from "./migrations/v6ToV7";
import { migrateV7ToV8 } from "./migrations/v7ToV8";
import { migrateV8ToV10 } from "./migrations/v8ToV10";
import { migrateV9ToV12 } from "./migrations/v9ToV12";
import { migrateV10ToV11 } from "./migrations/v10ToV11";
import { migrateV11ToV12 } from "./migrations/v11ToV12";
import { migrateV12ToV13 } from "./migrations/v12ToV13";
import { migrateV13ToV14 } from "./migrations/v13ToV14";
import { migrateV14ToV15 } from "./migrations/v14ToV15";
import { migrateV15ToV16 } from "./migrations/v15ToV16";
import { migrateV16ToV17 } from "./migrations/v16ToV17";
import { migrateV17ToV18 } from "./migrations/v17ToV18";
import { migrateV18ToV19 } from "./migrations/v18ToV19";
import { migrateV19ToV20 } from "./migrations/v19ToV20";
import { migrateV20ToV21 } from "./migrations/v20ToV21";
import type { ParseOptions } from "./persist";
import {
  characterFromSave,
  isSave,
  isSaveV2,
  isSaveV3,
  isSaveV4,
  isSaveV5,
  isSaveV6,
  isSaveV7,
  isSaveV8,
  isSaveV9,
  isSaveV10,
  isSaveV11,
  isSaveV12,
  isSaveV13,
  isSaveV14,
  isSaveV15,
  isSaveV16,
  isSaveV17,
  isSaveV18,
  isSaveV19,
  isSaveV20,
} from "./saveV2";
import { recordOf } from "./storedCharacterRecord";
import { parseV1Character } from "./v1/persistence";

const savedAtOf = (value: unknown): string | undefined => {
  const meta = (value as { meta?: { savedAt?: unknown } } | null)?.meta;
  return typeof meta?.savedAt === "string" ? meta.savedAt : undefined;
};

export const migrateLegacySave = (
  value: unknown,
  options: Omit<ParseOptions, "onMigrated">,
): { character: Character; migratedV1: boolean } | null => {
  const record = recordOf(value);
  if (!record) return null;
  const v3 = isSaveV2(record)
    ? migrateV2ToV3(record, options.now).save
    : record;
  const v4 = isSaveV3(v3) ? migrateV3ToV4(v3, options.now).save : v3;
  const v5 = isSaveV4(v4) ? migrateV4ToV5(v4, options.now).save : v4;
  const v6 = isSaveV5(v5) ? migrateV5ToV6(v5, options.now).save : v5;
  const v7 = isSaveV6(v6) ? migrateV6ToV7(v6, options.now).save : v6;
  const v8 = isSaveV7(v7) ? migrateV7ToV8(v7) : v7;
  const v10 = isSaveV8(v8) ? migrateV8ToV10(v8) : v8;
  const v11 = isSaveV10(v10) ? migrateV10ToV11(v10) : v10;
  const v12 = isSaveV9(v11)
    ? migrateV9ToV12(v11)
    : isSaveV11(v11)
      ? migrateV11ToV12(v11)
      : v11;
  const v13 = isSaveV12(v12) ? migrateV12ToV13(v12) : v12;
  const v14 = isSaveV13(v13) ? migrateV13ToV14(v13) : v13;
  const v15 = isSaveV14(v14) ? migrateV14ToV15(v14) : v14;
  const v16 = isSaveV15(v15) ? migrateV15ToV16(v15) : v15;
  const v17 = isSaveV16(v16) ? migrateV16ToV17(v16) : v16;
  const v18 = isSaveV17(v17) ? migrateV17ToV18(v17) : v17;
  const v19 = isSaveV18(v18) ? migrateV18ToV19(v18) : v18;
  const v20 = isSaveV19(v19) ? migrateV19ToV20(v19) : v19;
  if (isSaveV20(v20)) {
    return {
      character: characterFromSave(migrateV20ToV21(v20)),
      migratedV1: false,
    };
  }
  const v1 = parseV1Character(value);
  if (!v1) return null;

  const extra: MigrationReportItem[] = [];
  let replacedV2: unknown;
  const mirrorSave = recordOf(options.mirror);
  if (
    mirrorSave &&
    (isSave(mirrorSave) ||
      isSaveV20(mirrorSave) ||
      isSaveV19(mirrorSave) ||
      isSaveV18(mirrorSave) ||
      isSaveV17(mirrorSave) ||
      isSaveV16(mirrorSave) ||
      isSaveV15(mirrorSave) ||
      isSaveV14(mirrorSave) ||
      isSaveV13(mirrorSave) ||
      isSaveV12(mirrorSave) ||
      isSaveV11(mirrorSave) ||
      isSaveV10(mirrorSave) ||
      isSaveV9(mirrorSave) ||
      isSaveV8(mirrorSave) ||
      isSaveV7(mirrorSave) ||
      isSaveV6(mirrorSave) ||
      isSaveV5(mirrorSave) ||
      isSaveV4(mirrorSave) ||
      isSaveV3(mirrorSave) ||
      isSaveV2(mirrorSave))
  ) {
    // An older tab wrote v1 after this browser wrote v2.
    const { migration: _old, ...replaced } = mirrorSave;
    replacedV2 = replaced;
    extra.push({
      kind: "staleTabWrite",
      id: "save",
      oldValue: savedAtOf(options.mirror) ?? null,
      newValue: savedAtOf(value) ?? null,
      action: "flagged",
    });
  }
  const { character } = migrateV1(
    v1,
    structuredClone(record),
    options.now,
    extra,
    replacedV2,
  );
  return { character, migratedV1: true };
};
