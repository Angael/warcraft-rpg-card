/**
 * Why: everything on the map as a list: search by name, or go through a continent region by region. Also the way to
 * the map for the keyboard and screen readers, for whom the picture is hidden.
 * Use in: WikiMapPage, beside the map. Keep out: moving the map (the page does).
 */
import { Button, PlainButton, Text, TextInput, Title } from "@/ui";
import { Search } from "lucide-react";
import { useState } from "react";
import { EntryLink } from "../components/Entry";
import s from "./MapIndex.module.css";
import { type Spot, getSpot, searchSpots, spotKicker } from "./worldMap";
import { CONTINENTS, PLACES, REGIONS } from "./worldMapData";

type Pick = {
  selectedId?: string;
  onPick: (spot: Spot) => void;
  onPoint: (id: string | undefined) => void;
};

/** What is picked: what it is, its places and the handbook entries that belong there. */
export function SpotDetails({ spot, onPick, onPoint }: { spot: Spot } & Pick) {
  const places =
    spot.type === "region"
      ? PLACES.filter(({ region }) => region === spot.id)
      : [];
  return (
    <section className={s.details} aria-label={spot.name} aria-live="polite">
      <Text size="xs" weight="semibold" color="muted">
        {spotKicker(spot)}
      </Text>
      <Title order={2}>{spot.name}</Title>
      <Text size="sm">{spot.text}</Text>
      {places.length ? (
        <ul className={s.places}>
          {places.map(({ id }) => (
            <SpotRow key={id} id={id} onPick={onPick} onPoint={onPoint} />
          ))}
        </ul>
      ) : null}
      {spot.entries?.length ? (
        <div>
          <Text size="xs" weight="semibold" color="muted">
            W podręczniku
          </Text>
          <ul className={s.entries}>
            {spot.entries.map((id) => (
              <li key={id}>
                <EntryLink id={id} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

function SpotRow({
  id,
  withKicker,
  selectedId,
  onPick,
  onPoint,
}: { id: string; withKicker?: boolean } & Pick) {
  const spot = getSpot(id);
  if (!spot) return null;
  return (
    <li>
      <PlainButton
        className={s.row}
        data-type={spot.type}
        aria-current={id === selectedId || undefined}
        onClick={() => onPick(spot)}
        onPointerEnter={() => onPoint(id)}
        onPointerLeave={() => onPoint(undefined)}
        onFocus={() => onPoint(id)}
        onBlur={() => onPoint(undefined)}
      >
        {spot.name}
        {withKicker ? (
          <Text as="span" size="xs" color="muted">
            {spotKicker(spot)}
          </Text>
        ) : null}
      </PlainButton>
    </li>
  );
}

export function MapIndex({
  onShowContinent,
  ...pick
}: Pick & { onShowContinent: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const found = searchSpots(query);
  return (
    <div className={s.index}>
      <TextInput
        type="search"
        aria-label="Szukaj na mapie"
        placeholder="Kraina albo miasto…"
        leftSection={<Search size={16} />}
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
      {query.trim() ? (
        found.length ? (
          <ul className={s.list}>
            {found.map(({ id }) => (
              <SpotRow key={id} id={id} withKicker {...pick} />
            ))}
          </ul>
        ) : (
          <Text size="sm" color="muted">
            Nie ma tego na mapie.
          </Text>
        )
      ) : (
        <>
          {CONTINENTS.map(({ id, name }) => (
            <section key={id} aria-label={name}>
              <div className={s.continent}>
                <Title order={3}>{name}</Title>
                <Button
                  size="xs"
                  variant="subtle"
                  aria-label={`Pokaż na mapie: ${name}`}
                  onClick={() => onShowContinent(id)}
                >
                  Pokaż
                </Button>
              </div>
              <ul className={s.list}>
                {REGIONS.filter(({ continent }) => continent === id).flatMap(
                  (region) => [
                    <SpotRow key={region.id} id={region.id} {...pick} />,
                    ...PLACES.filter((place) => place.region === region.id).map(
                      (place) => (
                        <SpotRow key={place.id} id={place.id} {...pick} />
                      ),
                    ),
                  ],
                )}
              </ul>
            </section>
          ))}
          <section aria-label="Na morzu">
            <div className={s.continent}>
              <Title order={3}>Na morzu</Title>
            </div>
            <ul className={s.list}>
              {PLACES.filter(({ region }) => !region).map(({ id }) => (
                <SpotRow key={id} id={id} {...pick} />
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
