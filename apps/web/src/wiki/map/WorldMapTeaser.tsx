/**
 * Why: shows the handbook has a map by showing a piece of it, instead of one more word among the section tiles.
 * Use in: WikiHomePage. Keep out: names and markers, unreadable at this size.
 */
import { Text } from "@/ui";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { MAP_HREF } from "../lib/kinds";
import { MapLand } from "./MapLand";
import s from "./WorldMap.module.css";

export function WorldMapTeaser() {
  return (
    <Link to={MAP_HREF} className={s.teaser}>
      <svg
        className={s.teaserMap}
        viewBox="0 130 1600 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <MapLand withGrid={false} />
      </svg>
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
