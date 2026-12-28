/** Public Markdown mirrors for wiki readers without JavaScript. Only canonical handbook data belongs here. */
import { CATALOG_MOUNTS } from "@/domain/companions/creatureCatalog";
import {
  abilityMeta,
  bodyText,
  orderedFields,
  questOf,
  recipeIngredientLists,
  statFields,
  tableNotes,
} from "@/wiki/lib/entryText";
import { entryTitle, pageLabel } from "@/wiki/lib/handbook";
import { handbook as hb } from "@/wiki/lib/handbookIndex";
import {
  KIND_LABELS,
  MOUNTS_HREF,
  kindFromSlug,
  kindHref,
} from "@/wiki/lib/kinds";
import { linkify } from "@/wiki/lib/linkify";
import type { HandbookEntry, LabeledFields } from "@wrpg/handbook";
import type { Hono } from "hono";
import type { UserRow } from "./db";

const home = "[Podręcznik](/wiki.md)";
const href = (id: string) => `/wiki/wpis/${encodeURIComponent(id)}.md`;
const link = (e: HandbookEntry, label = entryTitle(hb, e)) =>
  `[${label.replace(/[\[\]]/g, "\\$&")}](${href(e.id)})`;
const list = (entries: HandbookEntry[]) =>
  entries.map((e) => `- ${link(e)} · ${pageLabel(e)}`).join("\n");
const index = [
  "# Warcraft RPG 10.1.0",
  ...[...hb.byKind.keys()].map(
    (kind) => `- [${KIND_LABELS[kind]}](${kindHref(kind)}.md)`,
  ),
  `- [Wierzchowce](${MOUNTS_HREF}.md)`,
];
function table(columns: string[], rows: string[][]) {
  const line = (row: string[]) =>
    `| ${row.map((x) => x.replaceAll("|", "\\|").replaceAll("\n", " ")).join(" | ")} |`;
  return [
    line(columns),
    line(columns.map(() => "---")),
    ...rows.map(line),
  ].join("\n");
}
export function entryMarkdown(e: HandbookEntry) {
  const rich = (text: string) =>
    linkify(hb, text, e.refs, e.id)
      .map((s) => {
        const target = s.id && hb.byId.get(s.id);
        return target ? link(target, s.text) : s.text;
      })
      .join("");
  const parent = e.parentId && hb.byId.get(e.parentId);
  const sections = [
    `# ${entryTitle(hb, e)}`,
    [
      home,
      `[${KIND_LABELS[e.kind]}](${kindHref(e.kind)}.md)`,
      parent && link(parent),
    ]
      .filter(Boolean)
      .join(" / "),
    `\`${e.id}\` · ${pageLabel(e)}`,
  ];
  const facts: string[] = [];
  const fields = (f?: LabeledFields) =>
    f
      ? orderedFields(f)
          .map(([k, v]) => `- **${k}**: ${rich(v)}`)
          .join("\n")
      : "";
  const meta = abilityMeta(e);
  if (meta.puCost !== undefined)
    facts.push(`- Koszt zakupu: ${meta.puCost} PU`);
  for (const r of meta.requirements) facts.push(`- Wymaganie: ${rich(r)}`);
  if ("level" in e) facts.push(`- Poziom: ${e.level}`);
  if ("circle" in e && e.circle !== undefined)
    facts.push(`- Krąg: ${e.circle}`);
  if ("activation" in e && e.activation)
    facts.push(`- Aktywacja: ${e.activation}`);
  if (e.kind === "pathLevel" && e.choose) facts.push(`- Wybierz: ${e.choose}`);
  if (e.kind === "skill")
    facts.push(`- Cechy: ${e.characteristics.join(", ")}`);
  facts.push(fields(statFields(e)));
  sections.push(facts.filter(Boolean).join("\n"));
  if (e.kind === "table")
    sections.push(
      table(
        e.columns.map(rich),
        e.rows.map((row) => row.map(rich)),
      ),
      rich(tableNotes(e)),
    );
  else sections.push(rich(bodyText(e)));
  const quest = questOf(e);
  if (quest)
    sections.push(
      "## Zadanie",
      rich(quest.task),
      "## Nagroda",
      rich(quest.reward),
    );
  if (e.kind === "creature") {
    sections.push(fields(e.stats));
    for (const a of e.actions ?? [])
      sections.push(`## ${a.name}`, fields(a.fields), rich(a.text));
  }
  if (e.kind === "skill")
    for (const r of e.ranks ?? [])
      sections.push(`## Ranga ${r.rank}`, rich(r.text));
  if (e.kind === "recipe")
    for (const items of recipeIngredientLists(e))
      sections.push(`Składniki: ${rich(items.join(", "))}`);
  if (e.kind === "abilitySchool")
    for (const [circle, note] of Object.entries(e.circleNotes ?? {}))
      sections.push(`Krąg ${circle}: ${rich(note)}`);
  if (e.kind === "class") {
    const schools = (hb.byKind.get("abilitySchool") ?? []).filter(
      (s) => s.kind === "abilitySchool" && s.classId === e.id,
    );
    if (schools.length) sections.push("## Księgi zdolności", list(schools));
  }
  const children = hb.children.get(e.id) ?? [];
  if (children.length) sections.push("## W tej sekcji", list(children));
  const refs = new Set([
    ...(e.refs ?? []),
    ...(e.kind === "abilitySchool" && e.classId ? [e.classId] : []),
    ...(e.summons ?? []).flatMap((s) => s.creatures),
  ]);
  const related = [...refs].flatMap((id) => hb.byId.get(id) ?? []);
  if (related.length) sections.push("## Powiązane", list(related));
  return `${sections.filter(Boolean).join("\n\n")}\n`;
}

export function addWikiMarkdown(app: Hono<{ Variables: { user: UserRow } }>) {
  function markdown(text: string) {
    return new Response(text, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  app.get("/llms.txt", (c) => c.text(`# Warcraft RPG\n\n- ${home}\n`));
  app.get("/wiki.md", () =>
    markdown(`${index[0]}\n\n${index.slice(1).join("\n")}\n`),
  );
  app.get("/wiki/:slug{[^/]+[.]md}", (c) => {
    const slug = c.req.param("slug").slice(0, -3);
    if (`/wiki/${slug}` === MOUNTS_HREF)
      return markdown(
        `# Wierzchowce\n\n${home}\n\n${table(
          ["Wierzchowiec", "Grupa", "Rola", "Cena", "Ruch", "Życie"],
          CATALOG_MOUNTS.map((m) => [
            link(hb.byId.get(m.id)!, m.name),
            m.mount.group,
            m.mount.role,
            m.mount.price ?? "–",
            m.block.stats.move ?? "–",
            m.block.stats.health ?? "–",
          ]),
        )}`,
      );
    const kind = kindFromSlug(slug);
    if (!kind) return c.notFound();
    return markdown(
      `# ${KIND_LABELS[kind]}\n\n${home}\n\n${list(hb.byKind.get(kind) ?? [])}\n`,
    );
  });
  app.get("/wiki/wpis/:entry{[^/]+[.]md}", (c) => {
    const e = hb.byId.get(c.req.param("entry").slice(0, -3));
    return e ? markdown(entryMarkdown(e)) : c.notFound();
  });
  app.use("/wiki/*", async (c, next) => {
    await next();
    if (
      c.res.ok &&
      c.res.headers.get("content-type")?.startsWith("text/html")
    ) {
      const path = c.req.path.replace(/\/$/, "");
      const slug = /^\/wiki\/([\w-]+)$/.exec(path)?.[1];
      const entry = /^\/wiki\/wpis\/([\w%:-]+)$/.exec(path)?.[1];
      if (
        path === "/wiki" ||
        path === MOUNTS_HREF ||
        kindFromSlug(slug) ||
        (entry && hb.byId.has(entry.replace(/%3a/gi, ":")))
      )
        c.header("Link", `<${path}.md>; rel="alternate"; type="text/markdown"`);
    }
  });
}
