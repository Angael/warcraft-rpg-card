import { ALL_PATH_ABILITIES } from "@/data/abilities/paths";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { describe, expect, it } from "vitest";

const pathAbilityModules = import.meta.glob("../*/*.ts", { eager: true });

describe("path abilities integrity", () => {
  it("uses globally unique ability ids", () => {
    const idOwners = new Map<string, string>();
    const duplicates: string[] = [];

    for (const collection of ALL_PATH_ABILITIES) {
      for (const [key, ability] of Object.entries(collection)) {
        const existingOwner = idOwners.get(ability.id);
        if (existingOwner) {
          duplicates.push(`${ability.id}: ${existingOwner}, ${key}`);
          continue;
        }
        idOwners.set(ability.id, key);
      }
    }

    expect(
      duplicates,
      `Duplicate path ability ids:\n${duplicates.join("\n")}`,
    ).toEqual([]);
  });

  it("uses ability ids matching path:* pattern", () => {
    const mismatches: string[] = [];

    for (const collection of ALL_PATH_ABILITIES) {
      for (const [key, ability] of Object.entries(collection)) {
        if (ability.id.startsWith("path:")) continue;
        mismatches.push(
          `${key}: id "${ability.id}" does not start with "path:"`,
        );
      }
    }

    expect(
      mismatches,
      `Path ability id pattern mismatches:\n${mismatches.join("\n")}`,
    ).toEqual([]);
  });

  it("has all path abilities registered in the catalog", () => {
    const missing: string[] = [];

    for (const collection of ALL_PATH_ABILITIES) {
      for (const ability of Object.values(collection)) {
        if (!ABILITY_REGISTRY_BY_ID[ability.id]) {
          missing.push(`${ability.id} (${ability.name})`);
        }
      }
    }

    expect(
      missing,
      `Path abilities not registered in catalog:\n${missing.join("\n")}`,
    ).toEqual([]);
  });

  it("does not have ids colliding with school or race abilities", () => {
    const collisions: string[] = [];

    for (const collection of ALL_PATH_ABILITIES) {
      for (const ability of Object.values(collection)) {
        const registered = ABILITY_REGISTRY_BY_ID[ability.id];
        if (registered && registered.sourceLabel !== "Ścieżka") {
          collisions.push(
            `${ability.id} collides with ${registered.sourceLabel} ability`,
          );
        }
      }
    }

    expect(
      collisions,
      `Path ability id collisions:\n${collisions.join("\n")}`,
    ).toEqual([]);
  });

  it("includes every path ability file from the filesystem", () => {
    const registeredIds = new Set(
      ALL_PATH_ABILITIES.flatMap((collection) =>
        Object.values(collection).map((a) => a.id),
      ),
    );

    const unregistered: string[] = [];
    const malformed: string[] = [];

    for (const [filePath, mod] of Object.entries(pathAbilityModules)) {
      const exports = mod as Record<string, unknown>;
      for (const [exportName, value] of Object.entries(exports)) {
        if (typeof value !== "object" || value === null || Array.isArray(value))
          continue;
        const entries = Object.values(value as Record<string, unknown>);
        const abilities = entries.filter(
          (entry): entry is { id: string } =>
            typeof entry === "object" &&
            entry !== null &&
            "id" in entry &&
            typeof (entry as { id: unknown }).id === "string",
        );
        if (abilities.length === 0) continue;
        for (const ability of abilities) {
          if (!ability.id.startsWith("path:")) {
            malformed.push(
              `${filePath} ${exportName}: id "${ability.id}" does not match path:* pattern`,
            );
          }
          if (!registeredIds.has(ability.id)) {
            unregistered.push(
              `${filePath} ${exportName}: ${ability.id} not in ALL_PATH_ABILITIES`,
            );
          }
        }
      }
    }

    expect(
      malformed,
      `Path ability files with malformed IDs:\n${malformed.join("\n")}`,
    ).toEqual([]);
    expect(
      unregistered,
      `Path ability files on disk not included in ALL_PATH_ABILITIES:\n${unregistered.join("\n")}`,
    ).toEqual([]);
  });
});
