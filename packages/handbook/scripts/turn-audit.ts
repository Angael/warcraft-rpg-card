/**
 * Print a filterable TSV for the #86 review. Tags locate candidate clauses,
 * never certify effect coverage. Even entries without a cost or a tag remain.
 */
import { HANDBOOK_ENTRIES, HANDBOOK_GRANTS } from "../src/catalog.ts";
import { costChoices, splitRepeatedCost } from "../src/costChoices.ts";
import { effectiveMechanics } from "../src/mechanics.ts";
import { price } from "../src/turnTrial.ts";

export function auditTurns() {
  return HANDBOOK_ENTRIES.flatMap((e) => {
    if (e.kind !== "ability" && e.kind !== "talent" && e.kind !== "pathOption")
      return [];
    const fields = e.fields ?? {};
    const type = fields.Typ ?? "";
    const cost = fields.Koszt;
    const grants = HANDBOOK_GRANTS.grants[e.id] ?? [];
    const tags: string[] = [];
    if (/\bstan\b/i.test(type)) tags.push("stance");
    if (/transformacj|przemian/i.test(type)) tags.push("form");
    if (/przywołan/i.test(type) || e.summons?.length) tags.push("summon");
    if (fields["Czas trwania"] || fields["Czas działania"])
      tags.push("duration");
    if (/podtrzym/i.test(type) || splitRepeatedCost(cost ?? ""))
      tags.push("upkeep");
    if (/regenerac/i.test(`${e.text} ${cost}`)) tags.push("renewal");
    if (/ładunk/i.test(`${e.text} ${cost}`)) tags.push("charges");
    if (/trafieni|krytyczn|poraż|niepowodzen|sukces/i.test(e.text))
      tags.push("outcome");
    if (/kończy się|przestaje działać|do momentu/i.test(e.text))
      tags.push("ends-on-event");
    if (
      grants.some(
        (g) => g.kind === "modifyAbility" || g.kind === "modifySchool",
      )
    )
      tags.push("modification");
    if (grants.length) tags.push("grants");
    const fixed = effectiveMechanics(e)?.cost;
    const variants = costChoices(cost ?? "");
    const status =
      fixed !== undefined
        ? fixed.length
          ? "fixed"
          : "free"
        : variants
          ? "choice"
          : cost
            ? "review"
            : "no-cost-field";
    return [
      {
        id: e.id,
        page: e.page,
        name: e.name,
        status,
        raw: cost ?? "",
        priced: e.kind === "ability" && !!price(e),
        tags,
      },
    ];
  });
}

if (import.meta.main) {
  console.log("id\tpage\tname\tcost\tbase_attempt\treview_tags\tsource");
  for (const r of auditTurns()) {
    console.log(
      [
        r.id,
        r.page,
        r.name,
        r.status,
        r.priced ? "priced" : "needs-input",
        r.tags.join(","),
        r.raw,
      ]
        .map((s) => String(s).replace(/[\t\r\n]/g, " "))
        .join("\t"),
    );
  }
}
