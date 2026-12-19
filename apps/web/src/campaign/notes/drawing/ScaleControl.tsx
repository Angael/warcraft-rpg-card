/**
 * Why: the GM's one button for a picture's scale. Without a scale it starts measuring at once; with one it is the scale
 * bar itself and opens what can be changed: measure again, the unit, how far the party gets in a day, or no scale.
 * Use in: the bar of the GM's picture (DrawBar). Keep out: measuring (ScaleGuide, DrawingLayer).
 */
import { Button, NumberInput, Popover, Segmented, Stack, Text } from "@/ui";
import { MAP_UNITS, MAX_PER_DAY, type NoteMap } from "@wrpg/campaign";
import { RulerDimensionLine, Trash2 } from "lucide-react";
import s from "./DrawBar.module.css";
import { ScaleBar } from "./ScaleBar";
import { UNIT_LABELS } from "./scale";
import type { DrawingSession } from "./useDrawingEditor";

export function ScaleControl({
  session,
  map,
  scale,
  onMap,
}: {
  session: DrawingSession;
  map: NoteMap | undefined;
  /** The picture's zoom. */
  scale: number;
  onMap: (map: NoteMap | null) => void;
}) {
  if (!map?.perPx)
    return (
      <button
        type="button"
        className={s.scale}
        aria-label="Dodaj skalę"
        aria-pressed={session.isMeasuring}
        onClick={session.isMeasuring ? session.stopMeasuring : session.measure}
      >
        <RulerDimensionLine size={18} />
        <span className={s.scaleName}>Dodaj skalę</span>
      </button>
    );
  return (
    <Popover
      title="Skala"
      width={300}
      placement="top-end"
      trigger={
        <button
          type="button"
          className={s.scale}
          aria-label="Skala"
          aria-pressed={session.isMeasuring}
        >
          <ScaleBar map={map} scale={scale} maxWidth={56} />
        </button>
      }
    >
      {(close) => (
        <Stack gap="md">
          <Button
            variant="light"
            leftSection={<RulerDimensionLine size={16} />}
            onClick={() => {
              close();
              session.measure();
            }}
          >
            Zmierz od nowa
          </Button>
          <NumberInput
            label={`Dystans na dzień podróży (${UNIT_LABELS[map.unit]})`}
            value={map.perDay}
            onChange={(perDay) => perDay > 0 && onMap({ ...map, perDay })}
            min={0.1}
            max={MAX_PER_DAY}
            decimals={1}
          />
          <Stack gap="xs">
            <Segmented
              fullWidth
              aria-label="Jednostka"
              value={map.unit}
              onChange={(unit) => onMap({ ...map, unit })}
              options={MAP_UNITS.map((value) => ({
                value,
                label: UNIT_LABELS[value],
              }))}
            />
            <Text size="sm" color="muted">
              Zmienia tylko nazwę jednostki, liczby zostają.
            </Text>
          </Stack>
          <Button
            variant="subtle"
            tone="danger"
            leftSection={<Trash2 size={16} />}
            onClick={() => {
              close();
              onMap(null);
            }}
          >
            Usuń skalę
          </Button>
        </Stack>
      )}
    </Popover>
  );
}
