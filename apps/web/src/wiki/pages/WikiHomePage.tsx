/**
 * Why: wiki landing: big quick-find entry, one tile per entry kind with counts, and the class → path,
 * race → origin and class → ability school trees (the most common ways players browse the handbook).
 * Use in: WikiRoutes (`/wiki`).
 */
import { CATALOG_MOUNTS } from "@/domain/companions/creatureCatalog";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { ActionCard, Card, Text, Title } from "@/ui";
import { Link } from "react-router";
import { EntryLink } from "../components/Entry";
import { KindIcon } from "../components/KindMarker";
import { QuickFindTrigger } from "../components/QuickFind";
import { BROWSE_KINDS, KIND_LABELS, MOUNTS_HREF, kindHref } from "../lib/kinds";
import { wikiIndex } from "../lib/wikiIndex";
import { WorldMapTeaser } from "../map/WorldMapTeaser";
import { MarkdownLink } from "./WikiShared";
import s from "./wiki.module.css";

export function WikiHomePage() {
  useDocumentTitle("Podręcznik");
  const hb = wikiIndex;
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <div className={s.overline}>
          Podręcznik · <MarkdownLink />
        </div>
        <Title order={1}>Warcraft RPG 10.1</Title>
        <p className={s.heroLead}>
          {hb.entries.length} wpisów z podręcznika. Najedź na link, by zobaczyć
          podgląd; kliknij, by otworzyć.
        </p>
        <QuickFindTrigger
          className={s.heroSearch}
          label="Szukaj zdolności, zasad, słów kluczowych…"
        />
      </header>

      <section className={s.kindGrid} aria-label="Działy">
        {BROWSE_KINDS.map((k) => (
          <ActionCard
            key={k}
            component={Link}
            to={kindHref(k)}
            leading={<KindIcon kind={k} size={15} />}
            title={KIND_LABELS[k]}
            trailing={
              <Text as="span" size="sm" weight="bold" color="faint">
                {hb.byKind.get(k)?.length ?? 0}
              </Text>
            }
          />
        ))}
        <ActionCard
          component={Link}
          to={MOUNTS_HREF}
          leading={<KindIcon kind="creature" size={15} />}
          title="Wierzchowce"
          trailing={
            <Text as="span" size="sm" weight="bold" color="faint">
              {CATALOG_MOUNTS.length}
            </Text>
          }
        />
      </section>

      <WorldMapTeaser />

      <div className={s.twoCol}>
        <Card padding="md">
          <Title style={{ marginBottom: "var(--sp-sm)" }} order={3}>
            Klasy i ścieżki
          </Title>
          <ul className={s.tree}>
            {(hb.byKind.get("class") ?? []).map((c) => (
              <li key={c.id}>
                <EntryLink id={c.id} />
                <ul>
                  {(hb.children.get(c.id) ?? [])
                    .filter((x) => x.kind === "classPath")
                    .map((p) => (
                      <li key={p.id}>
                        <EntryLink id={p.id} />
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </Card>
        <Card padding="md">
          <Title style={{ marginBottom: "var(--sp-sm)" }} order={3}>
            Rasy i pochodzenia
          </Title>
          <ul className={s.tree}>
            {(hb.byKind.get("race") ?? []).map((r) => (
              <li key={r.id}>
                <EntryLink id={r.id} />
                <ul>
                  {(hb.children.get(r.id) ?? [])
                    .filter((x) => x.kind === "origin")
                    .map((o) => (
                      <li key={o.id}>
                        <EntryLink id={o.id} />
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </Card>
        <Card padding="md" className={s.homeWide}>
          <Title style={{ marginBottom: "var(--sp-sm)" }} order={3}>
            Księgi zdolności
          </Title>
          <ul className={s.tree}>
            {(hb.byKind.get("class") ?? []).map((c) => {
              const schools = (hb.byKind.get("abilitySchool") ?? []).filter(
                (x) => x.kind === "abilitySchool" && x.classId === c.id,
              );
              if (!schools.length) return null;
              const emblem = c.kind === "class" ? c.emblem : undefined;
              return (
                <li key={c.id}>
                  <span className={s.treeHead}>
                    {emblem ? (
                      <img
                        className={s.treeEmblem}
                        src={emblem.src}
                        width={emblem.width}
                        height={emblem.height}
                        alt=""
                        decoding="async"
                      />
                    ) : null}
                    <EntryLink id={c.id} />
                  </span>
                  <ul>
                    {schools.map((x) => (
                      <li key={x.id}>
                        <EntryLink id={x.id} />
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
            <li>
              Księgi zaawansowane
              <ul>
                {(hb.byKind.get("abilitySchool") ?? [])
                  .filter((x) => x.kind === "abilitySchool" && !x.classId)
                  .map((x) => (
                    <li key={x.id}>
                      <EntryLink id={x.id} />
                    </li>
                  ))}
              </ul>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
