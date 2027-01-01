/**
 * Why: a sideways gallery of every playable people's portrait on `/`, each opening its race page. Forty
 * portraits would swamp the page as a grid; a rail to swipe keeps them one row tall and lazy-loads the rest.
 * Use in: HomePage.
 * Keep out: handbook data imports (names from WOW_RACE_NAMES_BY_ID, pictures and entry ids from handbookArt).
 */
import { RACE_ART, RACE_IDS } from "@/components/shared/handbookArt";
import { WOW_RACE_NAMES_BY_ID } from "@/lib/wowReferenceData";
import { Carousel, CarouselArrows, useCarousel } from "@/ui";
import { KIND_LABELS, entryHref, kindHref } from "@/wiki/lib/kinds";
import { Link } from "react-router";
import s from "./RaceRail.module.css";
import { Chapter } from "./SectionHead";

export function RaceRail({ activeRaceId }: { activeRaceId?: string }) {
  const carousel = useCarousel();
  return (
    <Chapter
      id="home-races"
      title="Ludy Azeroth"
      subtitle={`${RACE_IDS.length} grywalnych ras, od ludzi i orków po niffenów.`}
      action={
        <div className={s.controls}>
          <Link to={kindHref("race")} className={s.all}>
            Wszystkie {KIND_LABELS.race.toLowerCase()}
          </Link>
          <CarouselArrows carousel={carousel} className={s.arrow} />
        </div>
      }
    >
      <Carousel carousel={carousel} className={s.rail} rowClassName={s.railRow}>
        {RACE_IDS.map((id) => (
          <li key={id}>
            <Link
              to={entryHref(RACE_ART[id].entryId)}
              className={s.card}
              aria-current={id === activeRaceId ? "true" : undefined}
            >
              <img
                className={s.img}
                src={RACE_ART[id].src}
                alt=""
                loading="eager"
                decoding="async"
              />
              <span className={s.name}>{WOW_RACE_NAMES_BY_ID[id]}</span>
            </Link>
          </li>
        ))}
      </Carousel>
    </Chapter>
  );
}
