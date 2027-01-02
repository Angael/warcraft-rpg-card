/**
 * Why: shows the handbook has a map by showing a piece of it, instead of one more word among the section tiles. The
 * picture is a screenshot of the map itself (the wiki home should not load and paint the whole world).
 * Use in: WikiHomePage.
 */
import teaser from "@/assets/world-map-teaser.webp";
import { Text } from "@/ui";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { MAP_HREF } from "../lib/kinds";
import s from "./WorldMap.module.css";

export function WorldMapTeaser() {
  return (
    <Link to={MAP_HREF} className={s.teaser}>
      <img
        className={s.teaserMap}
        src={teaser}
        width={1600}
        height={520}
        loading="lazy"
        alt=""
      />
      <span className={s.teaserText}>
        <span className={s.teaserTitle}>
          Mapa świata <ArrowRight size={17} aria-hidden="true" />
        </span>
        <Text as="span" size="sm" color="secondary">
          Kontynenty, krainy i miasta Azeroth
        </Text>
      </span>
    </Link>
  );
}
