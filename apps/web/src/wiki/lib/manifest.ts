/**
 * Builds the wiki's global summary lookups once at the lazy feature boundary.
 * Use for navigation, listings and links. Load full entries through contentFiles.
 */
import manifest from "@wrpg/handbook/wiki-manifest.json";
import type { WikiManifest } from "@wrpg/handbook/wikiManifest";
import { buildBackrefs, buildEntryLookups } from "./entryLookups";

export function buildManifestIndex(manifest: WikiManifest) {
  const lookups = buildEntryLookups(manifest.entries, manifest.retired);
  return {
    ...lookups,
    files: manifest.files,
    backrefs: buildBackrefs(lookups.entries),
  };
}

export type ManifestIndex = ReturnType<typeof buildManifestIndex>;

export const manifestIndex = buildManifestIndex(manifest as WikiManifest);

/** The manifest is ready as soon as the lazy wiki feature loads. */
export function useManifest(): ManifestIndex {
  return manifestIndex;
}
