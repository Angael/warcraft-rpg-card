/** List book purchase notes that still require human interpretation after content generation. */
import { HANDBOOK_ENTRIES } from "../src/index.ts";

for (const entry of HANDBOOK_ENTRIES) {
  if (entry.kind !== "ability" || !entry.parentId?.startsWith("abilitySchool:"))
    continue;
  entry.requirements?.forEach((note, index) => {
    if (!entry.requirementRules?.[index]) console.log(entry.id, note);
  });
}
