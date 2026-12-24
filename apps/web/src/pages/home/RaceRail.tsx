/**
 * Why: a sideways gallery of every playable people's portrait on `/`, each opening its race page. Forty
 * portraits would swamp the page as a grid; a scroll rail keeps them one row tall and lazy-loads the rest.
 * Use in: HomePage.
 * Keep out: handbook data imports (names from WOW_RACE_NAMES_BY_ID, pictures and entry ids from handbookArt).
 */
import { RACE_ART, RACE_IDS } from "@/components/shared/handbookArt";
import { WOW_RACE_NAMES_BY_ID } from "@/lib/wowReferenceData";
import { IconButton } from "@/ui";
import { KIND_LABELS, entryHref, kindHref } from "@/wiki/lib/kinds";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";
import s from "./RaceRail.module.css";
import { SectionHead } from "./SectionHead";

export function RaceRail({ activeRaceId }: { activeRaceId?: string }) {
  const railRef = useRef<HTMLUListElement>(null);
  const scrollBy = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="home-races">
      <SectionHead
        id="home-races"
        title="Ludy Azeroth"
        subtitle={`${RACE_IDS.length} grywalnych ras, od ludzi i orków po niffenów.`}
        action={
          <div className={s.controls}>
            <Link to={kindHref("race")} className={s.all}>
              Wszystkie {KIND_LABELS.race.toLowerCase()}
            </Link>
            <span className={s.arrows}>
              <IconButton
                tooltip="Przewiń w lewo"
                variant="default"
                onClick={() => scrollBy(-1)}
              >
                <ChevronLeft size={18} />
              </IconButton>
              <IconButton
                tooltip="Przewiń w prawo"
                variant="default"
                onClick={() => scrollBy(1)}
              >
                <ChevronRight size={18} />
              </IconButton>
            </span>
          </div>
        }
      />
      <ul ref={railRef} className={s.rail}>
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
      </ul>
    </section>
  );
}
