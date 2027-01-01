/**
 * Why: the eleven class crests in one row on `/`, each a doorway to its class page in the handbook. The crests
 * are the most recognisable art in the book; on phones the row is swiped sideways instead of shrinking them.
 * Use in: HomePage.
 * Keep out: handbook data imports (names come from WOW_CLASS_NAMES_BY_ID, pictures from handbookArt).
 */
import { CLASS_IDS, classEmblem } from "@/components/shared/handbookArt";
import { WOW_CLASS_NAMES_BY_ID } from "@/lib/wowReferenceData";
import { Carousel, useCarousel } from "@/ui";
import { entryHref } from "@/wiki/lib/kinds";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import s from "./ClassRibbon.module.css";
import { Chapter } from "./SectionHead";

/** All eleven fit from here on (the same width as in the CSS). */
const ALL_FIT = { breakpoints: { "(min-width: 1101px)": { active: false } } };

export function ClassRibbon({ activeClassId }: { activeClassId?: string }) {
  const carousel = useCarousel(ALL_FIT);
  return (
    <Chapter
      id="home-classes"
      title="Klasy"
      subtitle="Jedenaście dróg bohatera. Każda z własnymi ścieżkami i księgami zdolności."
    >
      <Carousel
        carousel={carousel}
        className={s.window}
        rowClassName={s.ribbon}
      >
        {CLASS_IDS.map((id, i) => (
          <li key={id} style={{ "--i": i } as CSSProperties}>
            <Link
              to={entryHref(id)}
              className={s.item}
              aria-current={id === activeClassId ? "true" : undefined}
            >
              <span className={s.crest}>
                <img
                  className={s.emblem}
                  src={classEmblem(id)}
                  alt=""
                  width={250}
                  height={250}
                  loading="eager"
                  decoding="async"
                />
              </span>
              <span className={s.name}>{WOW_CLASS_NAMES_BY_ID[id]}</span>
            </Link>
          </li>
        ))}
      </Carousel>
    </Chapter>
  );
}
