/**
 * Why: the world map as a page of the handbook: the map, a field that travels to a place, and a card about what is
 * picked. What is picked lives in the address (`?miejsce=stormwind`), so a GM can send a link to a place.
 * Use in: WikiRoutes (`/wiki/mapa`), linked from the wiki home and quick find.
 * Keep out: drawing (MapEngine) and the data (worldMapData).
 */
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { IconButton, Text, Title } from "@/ui";
import { X } from "lucide-react";
import { useRef } from "react";
import { useSearchParams } from "react-router";
import { EntryLink } from "../components/Entry";
import { MapSearch } from "../map/MapSearch";
import { WorldMap } from "../map/WorldMap";
import { type Spot, getSpot, spotKicker } from "../map/worldMap";
import s from "./WikiMapPage.module.css";
import { Crumbs } from "./WikiShared";

const PARAM = "miejsce";

export default function WikiMapPage() {
  const [params, setParams] = useSearchParams();
  const selected = getSpot(params.get(PARAM));
  useDocumentTitle(selected ? `${selected.name} · Mapa świata` : "Mapa świata");
  const map = useRef<{ show: (spot: Spot) => void }>(null);

  const select = (spot: Spot | undefined) =>
    setParams(spot ? { [PARAM]: spot.id } : {}, {
      replace: true,
      preventScrollReset: true,
    });

  return (
    <div className={s.page}>
      <Crumbs
        items={[<span key="page">Mapa świata</span>]}
        showMarkdown={false}
      />
      <div className={s.frame}>
        <WorldMap
          ref={map}
          className={s.map}
          selected={selected}
          onSelect={select}
        />
        <MapSearch
          className={s.search}
          onPick={(spot) => {
            select(spot);
            map.current?.show(spot);
          }}
        />
        {selected ? (
          <SpotCard
            key={selected.id}
            spot={selected}
            onClose={() => select(undefined)}
          />
        ) : null}
      </div>
    </div>
  );
}

/** What is picked and the handbook entries that belong there. */
function SpotCard({ spot, onClose }: { spot: Spot; onClose: () => void }) {
  return (
    <section className={s.spot} aria-label={spot.name}>
      <IconButton className={s.close} tooltip="Zamknij" onClick={onClose}>
        <X size={17} />
      </IconButton>
      <Text size="xs" weight="semibold" color="muted">
        {spotKicker(spot)}
      </Text>
      <Title order={2}>{spot.name}</Title>
      {spot.text ? <Text size="sm">{spot.text}</Text> : null}
      {spot.entries?.length ? (
        <ul className={s.entries}>
          {spot.entries.map((id) => (
            <li key={id}>
              <EntryLink id={id} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
