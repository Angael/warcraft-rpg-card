/**
 * TEMPORARY, removed with the v1 starting data.
 * Use at the calls from handbook-based character code into the v1 catalogs.
 */
import { v1IdsFor } from "@/domain/engine/idMap/idMap";
import type { ClassId, ClassPathId, OriginId, RaceId } from "./v1IdentityIds";

export const toV1RaceId = (id: string): RaceId | "" =>
  (v1IdsFor("races", id)[0] as RaceId | undefined) ?? "";

export const toV1OriginId = (id: string): OriginId | "" =>
  (v1IdsFor("origins", id)[0] as OriginId | undefined) ?? "";

export const toV1ClassId = (id: string): ClassId | "" =>
  (v1IdsFor("classes", id)[0] as ClassId | undefined) ?? "";

export const toV1PathId = (id: string): ClassPathId | "" =>
  (v1IdsFor("classPaths", id)[0] as ClassPathId | undefined) ?? "";
