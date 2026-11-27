import { PanelCard } from "@/components/ui/PanelCard";
import { Title } from "@/components/ui/primitives";
/**
 * Why: wiki landing: big quick-find entry, one tile per entry kind with counts, and the class → path,
 * race → origin and class → ability school trees (the most common ways players browse the handbook).
 * Use in: WikiRoutes (`/wiki`).
 */
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { Link } from "react-router";
import { EntryLink } from "../components/Entry";
import { QuickFindTrigger } from "../components/QuickFind";
import { BROWSE_KINDS, KIND_LABELS, kindHref } from "../lib/kinds";
import { useHandbook } from "../lib/loadHandbook";
import { WikiLoading } from "./WikiShared";
import s from "./wiki.module.css";

export function WikiHomePage() {
  useDocumentTitle("Podręcznik");
  const hb = useHandbook();
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <div className={s.overline}>Podręcznik</div>
        <Title order={1}>Warcraft RPG 10.1</Title>
        <p className={s.heroLead}>
          {hb ? `${hb.entries.length} wpisów z podręcznika. ` : ""}Najedź na
          link, by zobaczyć podgląd; kliknij, by otworzyć.
        </p>
        <QuickFindTrigger
          className={s.heroSearch}
          label="Szukaj zdolności, zasad, słów kluczowych…"
        />
      </header>

      <section className={s.kindGrid} aria-label="Działy">
        {BROWSE_KINDS.map((k) => (
          <Link key={k} className={s.kindCard} to={kindHref(k)}>
            <span className={s.kindName}>{KIND_LABELS[k]}</span>
            <span className={s.kindCount}>
              {hb ? (hb.byKind.get(k)?.length ?? 0) : ""}
            </span>
          </Link>
        ))}
      </section>

      {!hb ? (
        <WikiLoading />
      ) : (
        <div className={s.twoCol}>
          <PanelCard padding="md">
            <Title order={3} mb="sm">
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
          </PanelCard>
          <PanelCard padding="md">
            <Title order={3} mb="sm">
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
          </PanelCard>
          <PanelCard padding="md" className={s.homeWide}>
            <Title order={3} mb="sm">
              Szkoły i księgi zdolności
            </Title>
            <ul className={s.tree}>
              {(hb.byKind.get("class") ?? []).map((c) => {
                const schools = (hb.byKind.get("abilitySchool") ?? []).filter(
                  (x) => x.kind === "abilitySchool" && x.classId === c.id,
                );
                if (!schools.length) return null;
                return (
                  <li key={c.id}>
                    <EntryLink id={c.id} />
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
          </PanelCard>
        </div>
      )}
    </div>
  );
}
