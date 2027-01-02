/**
 * Why: the GM says where the heroes are, and the weather gets that land's chances. A long list, found by typing (also by the Polish
 * name), with a strip of each land's weather, so lands are compared before one is picked. Lands the GM changed are marked.
 * Use in: WeatherDraw. Keep out: the lands (weatherLands.ts), keeping the changes (weatherOdds.ts).
 */
import { fuzzySearch } from "@/lib/fuzzy";
import { Button, Finder, PlainButton, Popover, Text } from "@/ui";
import { WEATHER_KINDS } from "@wrpg/campaign";
import { ChevronDown, MapPin } from "lucide-react";
import { type CSSProperties, useMemo, useState } from "react";
import { LAND_GROUPS, WEATHER_LANDS, type WeatherLand } from "../weatherLands";
import { type OddsBook, currentOdds, landOf } from "../weatherOdds";
import s from "./LandPicker.module.css";

const keyOf = ({ id }: WeatherLand) => id;

export function LandPicker({
  book,
  disabled,
  onPick,
  onResetAll,
}: {
  book: OddsBook;
  disabled?: boolean;
  onPick: (landId: string) => void;
  /** Every land gets its own chances back. */
  onResetAll: () => void;
}) {
  const [query, setQuery] = useState("");
  const [asksReset, setAsksReset] = useState(false);
  const land = landOf(book.land);
  const changedCount = Object.keys(book.changed).length;
  const groups = useMemo(() => {
    // The best hits first when looking for one; by continent when looking around.
    if (query.trim())
      return [
        {
          key: "found",
          items: fuzzySearch(WEATHER_LANDS, query, ({ name, also, group }) => [
            name,
            also,
            group,
          ]),
        },
      ];
    return LAND_GROUPS.map((group) => ({
      key: group,
      title: group,
      items: WEATHER_LANDS.filter((item) => item.group === group),
    }));
  }, [query]);

  return (
    <Popover
      title="Kraina"
      width={440}
      placement="bottom-start"
      focusField
      onOpenChange={() => {
        setQuery("");
        setAsksReset(false);
      }}
      trigger={
        <PlainButton
          className={s.field}
          disabled={disabled}
          aria-label={`Kraina: ${land.name}`}
        >
          <MapPin size={18} aria-hidden />
          <strong className={s.name}>{land.name}</strong>
          <span className={s.group}>{land.group}</span>
          <ChevronDown size={16} aria-hidden />
        </PlainButton>
      }
    >
      {(close) => (
        <div className={s.panel}>
          <Finder
            fill
            className={s.finder}
            query={query}
            onQueryChange={setQuery}
            searchLabel="Szukaj krainy"
            placeholder="Np. Duskwood, pustynia, zima…"
            groups={groups}
            getKey={keyOf}
            selectedKey={land.id}
            onActivate={({ id }) => {
              onPick(id);
              close();
            }}
            renderItem={(item, option) => {
              const odds = currentOdds({ ...book, land: item.id });
              return (
                <div
                  {...option}
                  className={s.option}
                  onClick={() => {
                    onPick(item.id);
                    close();
                  }}
                >
                  <span className={s.optionName}>
                    {item.name}
                    {book.changed[item.id] ? (
                      <span className={s.changed}>zmienione</span>
                    ) : null}
                  </span>
                  <span className={s.mix} aria-hidden>
                    {WEATHER_KINDS.filter((kind) => odds[kind] > 0).map(
                      (kind) => (
                        <span
                          key={kind}
                          style={
                            {
                              flexGrow: odds[kind],
                              background: `var(--sky-${kind})`,
                            } as CSSProperties
                          }
                        />
                      ),
                    )}
                  </span>
                </div>
              );
            }}
          />
          {changedCount ? (
            <div className={s.reset}>
              <Text size="xs" color="muted">
                {asksReset
                  ? "Twoje szanse znikną we wszystkich krainach."
                  : `Krainy z twoimi szansami: ${changedCount}`}
              </Text>
              <Button
                size="sm"
                variant={asksReset ? "filled" : "subtle"}
                tone={asksReset ? "danger" : "neutral"}
                onClick={() => {
                  if (!asksReset) return setAsksReset(true);
                  onResetAll();
                  setAsksReset(false);
                }}
              >
                {asksReset ? "Tak, przywróć" : "Przywróć wszystkie"}
              </Button>
            </div>
          ) : null}
        </div>
      )}
    </Popover>
  );
}
