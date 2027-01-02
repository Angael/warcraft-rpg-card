/**
 * Why: the world map as a page of the handbook: the map, what is picked on it and the list of everything there. What
 * is picked lives in the address (`?miejsce=stormwind`), so a GM can send a link to a place.
 * Use in: WikiRoutes (`/wiki/mapa`), linked from the wiki home and quick find.
 * Keep out: drawing (WorldMap) and the data (worldMapData).
 */
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { Card, ScrollShade, Text, Title, useZoom } from "@/ui";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { MapIndex, SpotDetails } from "../map/MapIndex";
import { WorldMap } from "../map/WorldMap";
import { type Spot, continentBox, getSpot, spotBox } from "../map/worldMap";
import { MAP_SIZE } from "../map/worldMapData";
import s from "./WikiMapPage.module.css";
import { Crumbs } from "./WikiShared";

const PARAM = "miejsce";

export function WikiMapPage() {
  const [params, setParams] = useSearchParams();
  const selected = getSpot(params.get(PARAM));
  useDocumentTitle(selected ? `${selected.name} · Mapa świata` : "Mapa świata");
  const zoom = useZoom({ pictureKey: "world", picture: MAP_SIZE });
  const [pointedId, setPointedId] = useState<string>();
  const mapRef = useRef<HTMLElement>(null);

  const select = (id: string | undefined) =>
    setParams(id ? { [PARAM]: id } : {}, {
      replace: true,
      preventScrollReset: true,
    });
  const bringMap = () =>
    mapRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  const pick = (spot: Spot) => {
    select(spot.id);
    zoom.showArea(spotBox(spot));
    bringMap();
  };

  // A link to a place opens on it; later picks on the map leave the map where it is.
  const { isReady, showArea } = zoom;
  const linked = useRef(selected);
  useEffect(() => {
    if (!isReady || !linked.current) return;
    showArea(spotBox(linked.current), "none");
    linked.current = undefined;
  }, [isReady, showArea]);

  const list = {
    selectedId: selected?.id,
    onPick: pick,
    onPoint: setPointedId,
  };
  return (
    <div className={s.page}>
      <Crumbs
        items={[<span key="page">Mapa świata</span>]}
        showMarkdown={false}
      />
      <header className={s.header}>
        <Title order={1}>Mapa świata</Title>
        <Text size="sm" color="muted">
          Układ umowny: kształty i odległości są przybliżone.
        </Text>
      </header>
      <div className={s.layout}>
        <section
          ref={mapRef}
          className={s.map}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: arrows and +/- move the map
          tabIndex={0}
          aria-label="Mapa. Strzałki przesuwają, plus i minus przybliżają."
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "Escape") select(undefined);
            else if (event.key.toLowerCase() !== "r" && zoom.onKey(event))
              event.preventDefault();
          }}
        >
          <WorldMap
            className={s.stage}
            zoom={zoom}
            selectedId={selected?.id}
            pointedId={pointedId}
            onSelect={select}
          />
        </section>
        <Card padding={0} className={s.side}>
          <ScrollShade className={s.shade} scrollerClassName={s.scroller}>
            {selected ? <SpotDetails spot={selected} {...list} /> : null}
            <MapIndex
              {...list}
              onShowContinent={(id) => {
                zoom.showArea(continentBox(id));
                bringMap();
              }}
            />
          </ScrollShade>
        </Card>
      </div>
    </div>
  );
}
