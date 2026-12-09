/**
 * Why: the page at `/`. Top to bottom: a hero (the active character's banner, or an invitation to create
 * one), "Twoje gry" (characters and the campaigns you run, with create/import), the handbook's
 * section tiles (with the PDF), then classes and races together as one "who can you play" chapter.
 * Use in: App route `/`.
 * Keep out: handbook data imports (this page must stay in the light initial bundle; pictures come from
 * components/shared/handbookArt).
 */
import { GamesRoster } from "@/components/characters/GamesRoster";
import { useCharacterStore } from "@/store/characterStore";
import { Card } from "@/ui";
import { useNavigate } from "react-router";
import classes from "./HomePage.module.css";
import { ClassRibbon } from "./home/ClassRibbon";
import { HandbookBento } from "./home/HandbookBento";
import { HomeHero } from "./home/HomeHero";
import { RaceRail } from "./home/RaceRail";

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
      <Card padding="lg" className={classes.panel}>
        <GamesRoster />
      </Card>
      <HandbookBento />
      <div className={classes.peoples}>
        <ClassRibbon activeClassId={classId} />
        <RaceRail activeRaceId={raceId} />
      </div>
    </main>
  );
}
