/**
 * Why: the one way to ask the map for a place by name: write a few letters, pick, and the map travels there. Focus stays
 * in the field, which points at the marked name (aria-activedescendant).
 * Use in: WikiMapPage, over the map. Keep out: moving the map (the page does) and how names match (worldMap).
 */
import { PlainButton, Text, TextInput, cx } from "@/ui";
import { MapPinned, Search } from "lucide-react";
import { type KeyboardEvent, useId, useMemo, useState } from "react";
import s from "./MapSearch.module.css";
import { type Spot, searchSpots, spotKicker } from "./worldMap";

export function MapSearch({
  onPick,
  className,
}: {
  onPick: (spot: Spot) => void;
  className?: string;
}) {
  const listId = useId();
  const [query, setQuery] = useState("");
  const [isOpen, setOpen] = useState(false);
  const [marked, setMarked] = useState(0);
  const found = useMemo(() => searchSpots(query), [query]);
  const isListed = isOpen && query.trim() !== "";

  const pick = (spot: Spot) => {
    setQuery(spot.name);
    setOpen(false);
    onPick(spot);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    const spot = found[marked];
    if (step && found.length) {
      if (isListed) setMarked((marked + step + found.length) % found.length);
      setOpen(true);
    } else if (event.key === "Enter" && isListed && spot) pick(spot);
    else if (event.key === "Escape" && isListed) setOpen(false);
    else return;
    event.preventDefault();
  };

  return (
    <div className={cx(s.search, className)}>
      <TextInput
        type="search"
        role="combobox"
        aria-label="Szukaj na mapie"
        aria-autocomplete="list"
        aria-expanded={isListed}
        aria-controls={isListed ? listId : undefined}
        aria-activedescendant={
          isListed && found.length ? `${listId}-${marked}` : undefined
        }
        autoComplete="off"
        placeholder="Dokąd? Miasto albo kraina…"
        leftSection={<Search size={17} />}
        value={query}
        onChange={(event) => {
          setQuery(event.currentTarget.value);
          setMarked(0);
          setOpen(true);
        }}
        onFocus={(event) => {
          event.currentTarget.select();
          setOpen(query.trim() !== "");
        }}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {isListed ? (
        <div
          className={s.list}
          id={listId}
          // biome-ignore lint/a11y/useSemanticElements: the list of the combobox
          role="listbox"
          aria-label="Miejsca na mapie"
          tabIndex={-1}
          // A press must not take the focus from the field.
          onMouseDown={(event) => event.preventDefault()}
        >
          {found.map((spot, i) => (
            <PlainButton
              key={spot.id}
              id={`${listId}-${i}`}
              // biome-ignore lint/a11y/useSemanticElements: an option of the list above
              role="option"
              tabIndex={-1}
              aria-selected={i === marked}
              className={cx(s.option, i === marked && s.marked)}
              onPointerMove={() => setMarked(i)}
              onClick={() => pick(spot)}
            >
              <span className={s.name}>{spot.name}</span>
              <span className={s.kicker}>{spotKicker(spot)}</span>
            </PlainButton>
          ))}
          {found.length ? null : (
            <Text size="sm" color="muted" className={s.none}>
              <MapPinned size={16} aria-hidden /> Nie ma tego na mapie.
            </Text>
          )}
        </div>
      ) : null}
    </div>
  );
}
