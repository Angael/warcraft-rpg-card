import mapArt from "@/assets/world-map-teaser.webp";
import { INGREDIENT_ICONS, SECTION_ART } from "@/components/shared/handbookArt";
/**
 * Why: the handbook's sections on `/` as a picture-led grid: the big sections get a tile with their best
 * illustration, the world map a strip across the grid, the rest a table-of-contents strip, so the home page shows what the book holds instead of a list of
 * words; the head links the PDF. A quick-access bar above the grid opens the quick find and lists the entries opened
 * last, so returning players jump straight back. Counts are left out on purpose: they need the 3 MB handbook, which this page must not load.
 * Use in: HomePage.
 * Keep out: handbook data imports.
 */
import { Button, cx } from "@/ui";
import { KindIcon, kindGroup } from "@/wiki/components/KindMarker";
import { QuickFindTrigger } from "@/wiki/components/QuickFind";
import { KIND_LABELS, MAP_HREF, entryHref, kindHref } from "@/wiki/lib/kinds";
import { readRecentEntries } from "@/wiki/lib/recentEntries";
import type { EntryKind } from "@wrpg/handbook";
import { ArrowRight, ArrowUpRight, Download, History } from "lucide-react";
import { type CSSProperties, useMemo } from "react";
import { Link } from "react-router";
import s from "./HandbookBento.module.css";
import { Chapter } from "./SectionHead";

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

/** Search plus the last opened entries: the way back into the book for a returning player. */
function QuickAccess() {
  const recent = useMemo(() => readRecentEntries().slice(0, 6), []);
  return (
    <div className={s.quick}>
      <QuickFindTrigger
        className={s.quickSearch}
        label="Zdolność, zasada, istota…"
      />
      <div className={s.recent}>
        <span className={s.recentLabel}>
          <History size={13} aria-hidden="true" /> Ostatnio otwierane
        </span>
        {recent.length ? (
          <ul className={s.recentList}>
            {recent.map((r) => (
              <li key={r.id}>
                <Link to={entryHref(r.id)} className={s.recentLink}>
                  <KindIcon kind={r.kind} size={13} />
                  <span>{r.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <span className={s.recentHint}>
            Tu pojawią się wpisy, które otworzysz. Najedź na odnośnik, by
            zobaczyć podgląd bez opuszczania strony.
          </span>
        )}
      </div>
    </div>
  );
}

export function HandbookBento() {
  return (
    <div>
      <Chapter
        id="home-handbook"
        className={s.chapter}
        title="Odkryj podręcznik"
        subtitle="Cały podręcznik Warcraft RPG w przeglądarce, z podglądem każdego odnośnika."
        action={
          <Button
            component="a"
            variant="default"
            size="sm"
            className={s.pdf}
            href="/Warcraft-RPG-10.1.0.pdf"
            download="Warcraft-RPG-10.1.0.pdf"
            leftSection={<Download size={16} className={s.pdfIcon} />}
            rightSection={<span className={s.pdfSize}>41 MB</span>}
          >
            Podręcznik w PDF
          </Button>
        }
      >
        <QuickAccess />
      </Chapter>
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
          to={MAP_HREF}
          className={cx(s.tile, s.wide)}
          style={{ gridArea: "map", "--i": 5 } as CSSProperties}
        >
          <img
            className={s.img}
            src={mapArt}
            alt=""
            loading="eager"
            decoding="async"
          />
          <span className={s.label}>
            <span className={s.name}>Mapa świata</span>
            <span className={s.blurb}>Kontynenty, krainy i miasta Azeroth</span>
          </span>
          <ArrowUpRight className={s.arrow} size={18} aria-hidden="true" />
        </Link>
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
    </div>
  );
}
