/**
 * Why: the page at `/`. Top to bottom: "Twoje gry" (a banner for the chosen character or campaign over a rail of
 * all of them, with create/import; an invitation when there is none), the handbook's section tiles (with the PDF),
 * then classes and races together as one "who can you play" chapter, and a footer.
 * Use in: App route `/`.
 * Keep out: handbook data imports (this page must stay in the light initial bundle; pictures come from
 * components/shared/handbookArt).
 */
import { GamesRoster } from "@/components/characters/GamesRoster";
import { useCharacterStore } from "@/store/characterStore";
import classes from "./HomePage.module.css";
import { ClassRibbon } from "./home/ClassRibbon";
import { HandbookBento } from "./home/HandbookBento";
import { HomeFooter } from "./home/HomeFooter";
import { RaceRail } from "./home/RaceRail";

export function HomePage() {
  const classId = useCharacterStore((s) =>
    s.character.isCreated ? s.character.classId : undefined,
  );
  const raceId = useCharacterStore((s) =>
    s.character.isCreated ? s.character.raceId : undefined,
  );

  return (
    <>
      <main className={classes.page}>
        <GamesRoster />
        <HandbookBento />
        <div className={classes.peoples}>
          <ClassRibbon activeClassId={classId} />
          <RaceRail activeRaceId={raceId} />
        </div>
      </main>
      <HomeFooter />
    </>
  );
}
