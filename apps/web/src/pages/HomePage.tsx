/**
 * Why: the page at `/`. Top to bottom: a hero (the active character's banner, or an invitation to create
 * one), your campaigns, the character roster beside a handbook companion (search, recently opened, PDF), the handbook's
 * section tiles, then classes and races together as one "who can you play" chapter.
 * Searching is the top bar's quick find; the companion only opens it.
 * Use in: App route `/`.
 * Keep out: handbook data imports (this page must stay in the light initial bundle; pictures come from
 * components/shared/handbookArt).
 */
import { CharacterRoster } from "@/components/characters/CharacterRoster";
import { useCharacterStore } from "@/store/characterStore";
import { Card } from "@/ui";
import { KindIcon } from "@/wiki/components/KindMarker";
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import { entryHref } from "@/wiki/lib/kinds";
import { readRecentEntries } from "@/wiki/lib/recentEntries";
import { ArrowRight, Download, History } from "lucide-react";
import { useMemo } from "react";
import { Link, useNavigate } from "react-router";
import classes from "./HomePage.module.css";
import { ClassRibbon } from "./home/ClassRibbon";
import { HandbookBento } from "./home/HandbookBento";
import { HomeCampaigns } from "./home/HomeCampaigns";
import { HomeHero } from "./home/HomeHero";
import { RaceRail } from "./home/RaceRail";

function HandbookCompanion() {
  const recent = useMemo(() => readRecentEntries().slice(0, 5), []);
  return (
    <section className={classes.companion} aria-labelledby="companion-title">
      <header className={classes.companionHead}>
        <h2 id="companion-title" className={classes.panelTitle}>
          Podręcznik
        </h2>
        <Link to="/wiki" className={classes.more}>
          Spis działów <ArrowRight size={14} />
        </Link>
      </header>
      <QuickFindTrigger
        className={classes.search}
        label="Zdolność, zasada, istota…"
      />

      <div className={classes.recent}>
        <div className={classes.label}>
          <History size={13} /> Ostatnio otwierane
        </div>
        {recent.length ? (
          <ul className={classes.recentList}>
            {recent.map((r) => (
              <li key={r.id}>
                <Link to={entryHref(r.id)} className={classes.recentLink}>
                  <KindIcon kind={r.kind} size={13} />
                  <span>{r.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className={classes.hint}>
            Tu pojawią się wpisy, które otworzysz. Najedź na odnośnik w
            podręczniku, by zobaczyć podgląd bez opuszczania strony.
          </p>
        )}
      </div>

      <a
        className={classes.pdf}
        href="/Warcraft-RPG-10.1.0.pdf"
        download="Warcraft-RPG-10.1.0.pdf"
      >
        <span className={classes.pdfIcon}>
          <Download size={16} />
        </span>
        <span className={classes.pdfText}>
          <strong>Podręcznik w PDF</strong>
          <span>Warcraft RPG 10.1.0 · 41 MB</span>
        </span>
      </a>
    </section>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const classId = useCharacterStore((s) =>
    s.character.isCreated ? s.character.classId : undefined,
  );
  const raceId = useCharacterStore((s) =>
    s.character.isCreated ? s.character.raceId : undefined,
  );

  return (
    <main className={classes.page}>
      <HomeHero onCreate={() => navigate("/create")} />
      <HomeCampaigns />
      <div className={classes.duo}>
        <Card padding="lg" className={classes.panel}>
          <CharacterRoster />
        </Card>
        <Card padding="lg" className={classes.panel}>
          <HandbookCompanion />
        </Card>
      </div>
      <HandbookBento />
      <div className={classes.peoples}>
        <ClassRibbon activeClassId={classId} />
        <RaceRail activeRaceId={raceId} />
      </div>
    </main>
  );
}
