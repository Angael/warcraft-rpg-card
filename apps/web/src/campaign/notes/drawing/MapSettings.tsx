/**
 * Why: makes a picture a map and sets what lines on it measure: the scale (taken from a drawn segment), its unit and
 * how far the party gets in a day. Opens from the dark bar under the GM's picture.
 * Use in: the GM's picture (NotePane). Keep out: measuring the segment (DrawingLayer, ScalePrompt).
 */
import {
  Button,
  NumberInput,
  Popover,
  Select,
  Stack,
  Switch,
  Text,
} from "@/ui";
import {
  MAP_UNITS,
  MAX_PER_DAY,
  type MapUnit,
  type NoteMap,
  formatDistance,
  newMap,
} from "@wrpg/campaign";
import { Map as MapIcon, Ruler } from "lucide-react";
import { UNIT_LABELS } from "./DrawToolbar";
import s from "./MapSettings.module.css";

/** "100 px = 5 km", rounded to something readable. */
const scaleText = (map: NoteMap) => {
  if (!map.perPx) return "bez skali";
  return `100 px = ${formatDistance(map.perPx * 100, map.unit)}`;
};

export function MapSettings({
  map,
  onChange,
  onMeasure,
}: {
  map: NoteMap | undefined;
  onChange: (map: NoteMap | null) => void;
  /** Draw the scale's segment now. */
  onMeasure: () => void;
}) {
  return (
    <Popover
      title="Mapa"
      width={300}
      placement="top"
      trigger={
        <button
          type="button"
          className={s.trigger}
          aria-pressed={Boolean(map)}
          aria-label={map ? `Mapa, ${scaleText(map)}` : "Mapa"}
        >
          <MapIcon size={17} />
          <span className={s.text}>{map ? scaleText(map) : "Mapa"}</span>
        </button>
      }
    >
      {(close) => (
        <Stack gap="md">
          <Switch
            label="To jest mapa"
            checked={Boolean(map)}
            onChange={(event) =>
              onChange(event.currentTarget.checked ? newMap() : null)
            }
          />
          {map ? (
            <>
              <Stack gap="xs">
                <Text size="sm" weight="semibold">
                  Skala: {scaleText(map)}
                </Text>
                <Text size="sm" color="muted">
                  Narysuj odcinek o znanej długości i wpisz, ile ma naprawdę.
                </Text>
                <Button
                  variant="light"
                  leftSection={<Ruler size={16} />}
                  onClick={() => {
                    close();
                    onMeasure();
                  }}
                >
                  {map.perPx ? "Zmierz od nowa" : "Wyznacz skalę"}
                </Button>
              </Stack>
              <div className={s.row}>
                <NumberInput
                  label="Tempo podróży na dzień"
                  value={map.perDay}
                  onChange={(perDay) =>
                    perDay > 0 && onChange({ ...map, perDay })
                  }
                  min={0.1}
                  max={MAX_PER_DAY}
                  decimals={1}
                />
                <Select
                  label="Jednostka"
                  value={map.unit}
                  onChange={(unit) =>
                    onChange({ ...map, unit: unit as MapUnit })
                  }
                  options={MAP_UNITS.map((value) => ({
                    value,
                    label: UNIT_LABELS[value],
                  }))}
                />
              </div>
              <Text size="sm" color="muted">
                Domyślnie 30 km dziennie: marsz pieszo. Zmiana jednostki nie
                przelicza skali.
              </Text>
            </>
          ) : null}
        </Stack>
      )}
    </Popover>
  );
}
