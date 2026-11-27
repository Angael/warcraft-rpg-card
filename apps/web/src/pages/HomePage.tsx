/**
 * Why: the page at `/`: every character the player has, listed at once (one click = make active and open the
 * sheet), plus a compact way into the handbook (sections, recently opened entries). Searching is done from the
 * top bar, so there is no second search box here.
 * Use in: App route `/`.
 * Keep out: handbook data imports (this page must stay in the light initial bundle).
 */
import { CharacterRoster } from "@/components/characters/CharacterRoster";
import { PanelCard } from "@/components/ui/PanelCard";
import {
  BROWSE_KINDS,
  KIND_LABELS,
  entryHref,
  kindHref,
} from "@/wiki/lib/kinds";
import { readRecentEntries } from "@/wiki/lib/recentEntries";
import { BookOpen, Download } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router";
import classes from "./HomePage.module.css";

function HandbookPanel() {
  const recent = useMemo(() => readRecentEntries().slice(0, 8), []);
  return (
    <section className={classes.handbook} aria-labelledby="handbook-title">
      <header className={classes.handbookHead}>
        <h2 id="handbook-title" className={classes.title}>
          <Link to="/wiki">
            <BookOpen size={18} /> Podręcznik
          </Link>
        </h2>
        <a
          className={classes.pdfLink}
          href="/Warcraft-RPG-10.1.0.pdf"
          download="Warcraft-RPG-10.1.0.pdf"
        >
          <Download size={14} /> PDF
        </a>
      </header>
      <div className={classes.kindGrid}>
        {BROWSE_KINDS.map((kind) => (
          <Link key={kind} to={kindHref(kind)} className={classes.kindTile}>
            {KIND_LABELS[kind]}
          </Link>
        ))}
      </div>
      {recent.length ? (
        <div className={classes.recent}>
          <div className={classes.sectionLabel}>Ostatnio otwierane</div>
          <div className={classes.recentList}>
            {recent.map((r) => (
              <Link key={r.id} to={entryHref(r.id)} className={classes.chip}>
                {r.name}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function HomePage() {
  return (
    <main className={classes.columns}>
      <PanelCard padding="lg">
        <CharacterRoster />
      </PanelCard>
      <PanelCard padding="lg">
        <HandbookPanel />
      </PanelCard>
    </main>
  );
}
