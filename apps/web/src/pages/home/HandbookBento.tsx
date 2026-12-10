import { INGREDIENT_ICONS, SECTION_ART } from "@/components/shared/handbookArt";
/**
 * Why: the handbook's sections on `/` as a picture-led grid: the big sections get a tile with their best
 * illustration, the rest a table-of-contents strip, so the home page shows what the book holds instead of a list of
 * words; the head links the PDF. Counts are left out on purpose: they need the 3 MB handbook, which this page must not load.
 * Use in: HomePage.
 * Keep out: handbook data imports.
 */
import { cx } from "@/ui";
import { KindIcon, kindGroup } from "@/wiki/components/KindMarker";
import { KIND_LABELS, kindHref } from "@/wiki/lib/kinds";
import type { EntryKind } from "@wrpg/handbook";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import s from "./HandbookBento.module.css";
import { SectionHead } from "./SectionHead";

/** Picture tiles in reading order; `area` places them in the grid (see the CSS grid-template-areas). */
const TILES: Array<{ kind: EntryKind; area: string; blurb: string }> = [
  { kind: "class", area: "cls", blurb: "Role, atrybuty i księgi każdej klasy" },
  { kind: "race", area: "race", blurb: "Ludy Azeroth i ich pochodzenia" },
  {
    kind: "classPath",
    area: "path",
    blurb: "Specjalizacje rozwijane z każdym poziomem",
  },
  {
    kind: "abilitySchool",
    area: "school",
    blurb: "Księgi czarów, technik i manewrów",
  },
  {
    kind: "creature",
    area: "beast",
    blurb: "Bestiariusz: bestie, nieumarli, żywiołaki, konstrukty",
  },
  {
    kind: "supplement",
    area: "supp",
    blurb: "Suplementy i księgi zaawansowane",
  },
  { kind: "rule", area: "rule", blurb: "Mechanika gry od testów po walkę" },
  { kind: "table", area: "table", blurb: "Tabele losowań i efektów" },
  { kind: "recipe", area: "recipe", blurb: "Alchemia, inżynieria i kuchnia" },
];

/** Sections with no cover picture: a table-of-contents strip under the grid. */
const LINKS: Array<{ kind: EntryKind; blurb: string }> = [
  { kind: "origin", blurb: "Skąd pochodzi bohater" },
  { kind: "ability", blurb: "Czary, techniki, manewry" },
  { kind: "talent", blurb: "Wybory na kolejnych progach" },
  { kind: "skill", blurb: "Testy poza walką" },
  { kind: "keyword", blurb: "Słownik terminów gry" },
  { kind: "item", blurb: "Broń, pancerze, ekwipunek" },
];

export function HandbookBento() {
  return (
    <section aria-labelledby="home-handbook">
      <SectionHead
        id="home-handbook"
        title="Odkryj podręcznik"
        subtitle="Cały podręcznik Warcraft RPG w przeglądarce, z podglądem każdego odnośnika."
        action={
          <a
            className={s.pdf}
            href="/Warcraft-RPG-10.1.0.pdf"
            download="Warcraft-RPG-10.1.0.pdf"
          >
            <Download size={14} /> Podręcznik w PDF
            <span className={s.pdfSize}>41 MB</span>
          </a>
        }
      />
      <div className={s.grid}>
        {TILES.map(({ kind, area, blurb }, i) => (
          <Link
            key={kind}
            to={kindHref(kind)}
            className={cx(
              s.tile,
              area === "cls" && s.big,
              area === "beast" && s.wide,
            )}
            style={{ gridArea: area, "--i": i } as CSSProperties}
          >
            <img
              className={s.img}
              src={SECTION_ART[kind]}
              alt=""
              loading="eager"
              decoding="async"
            />
            <span className={s.label}>
              <span className={s.name}>{KIND_LABELS[kind]}</span>
              <span className={s.blurb}>{blurb}</span>
            </span>
            <ArrowUpRight className={s.arrow} size={18} aria-hidden="true" />
          </Link>
        ))}
        <Link
          to={kindHref("ingredient")}
          className={`${s.tile} ${s.herbs}`}
          style={{ gridArea: "herb", "--i": TILES.length } as CSSProperties}
        >
          <span className={s.fan} aria-hidden="true">
            {INGREDIENT_ICONS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="eager"
                style={
                  {
                    "--n": i - (INGREDIENT_ICONS.length - 1) / 2,
                  } as CSSProperties
                }
              />
            ))}
          </span>
          <span className={s.label}>
            <span className={s.name}>{KIND_LABELS.ingredient}</span>
            <span className={s.blurb}>Zioła i odczynniki do receptur</span>
          </span>
          <ArrowUpRight className={s.arrow} size={18} aria-hidden="true" />
        </Link>
      </div>
      <nav className={s.toc} aria-label="Pozostałe działy podręcznika">
        {LINKS.map(({ kind, blurb }) => (
          <Link
            key={kind}
            to={kindHref(kind)}
            className={s.tocItem}
            data-kind-group={kindGroup(kind)}
          >
            <KindIcon kind={kind} size={18} className={s.tocIcon} />
            <span className={s.tocText}>
              <span className={s.tocName}>{KIND_LABELS[kind]}</span>
              <span className={s.tocBlurb}>{blurb}</span>
            </span>
            <ArrowRight className={s.tocArrow} size={15} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
