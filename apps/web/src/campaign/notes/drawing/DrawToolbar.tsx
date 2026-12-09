/**
 * Why: the GM's drawing buttons on the dark bar under a picture: the tool, the colour (semantic tones), undo, remove;
 * and the small question that follows a label (its text) or a scale segment (its real length).
 * Use in: the GM's picture (NotePane), with one useDrawingEditor. Keep out: the drawing itself (DrawingLayer).
 */
import {
  Button,
  NumberInput,
  Segmented,
  Select,
  TextInput,
  Tooltip,
  ZoomButton,
} from "@/ui";
import {
  DRAW_TONES,
  type DrawTone,
  MAP_UNITS,
  MAX_LABEL,
  type MapUnit,
  type NoteMap,
  pixelLength,
  scaleFrom,
} from "@wrpg/campaign";
import {
  Eraser,
  MousePointer2,
  MoveUpRight,
  Pencil,
  Ruler,
  Slash,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import s from "./DrawToolbar.module.css";
import { type DrawTool, toneColor } from "./DrawingLayer";
import type { DrawMode, DrawingSession } from "./useDrawingEditor";

const TOOLS: { tool: DrawTool; label: string; icon: ReactNode }[] = [
  {
    tool: "select",
    label: "Zaznacz i przesuń",
    icon: <MousePointer2 size={17} />,
  },
  { tool: "arrow", label: "Strzałka", icon: <MoveUpRight size={18} /> },
  { tool: "line", label: "Linia", icon: <Slash size={17} /> },
  { tool: "pen", label: "Pióro", icon: <Pencil size={17} /> },
  { tool: "text", label: "Napis", icon: <Type size={17} /> },
];

const TONE_NAMES: Record<DrawTone, string> = {
  danger: "Czerwony",
  warning: "Żółty",
  success: "Zielony",
  info: "Niebieski",
  magic: "Fioletowy",
  neutral: "Szary",
};

export const UNIT_LABELS: Record<MapUnit, string> = {
  km: "km",
  mi: "mile",
  m: "m",
};

export function ModeSwitch({
  mode,
  onChange,
}: { mode: DrawMode; onChange: (mode: DrawMode) => void }) {
  return (
    <Segmented
      size="sm"
      aria-label="Tryb"
      className={s.mode}
      value={mode}
      onChange={onChange}
      options={[
        { value: "view", label: "Przeglądaj" },
        { value: "draw", label: "Rysuj" },
      ]}
    />
  );
}

export function DrawToolbar({
  session,
  isMap,
}: {
  session: DrawingSession;
  /** Maps get the scale tool. */
  isMap: boolean;
}) {
  const tools = isMap
    ? [
        ...TOOLS,
        {
          tool: "scale" as const,
          label: "Skala: zmierz odcinek",
          icon: <Ruler size={17} />,
        },
      ]
    : TOOLS;
  return (
    <div className={s.bar} role="toolbar" aria-label="Rysowanie">
      <div className={s.group}>
        {tools.map(({ tool, label, icon }) => (
          <ZoomButton
            key={tool}
            label={label}
            pressed={session.tool === tool}
            onClick={() => session.setTool(tool)}
          >
            {icon}
          </ZoomButton>
        ))}
      </div>
      <div className={s.group} role="radiogroup" aria-label="Kolor">
        {DRAW_TONES.map((tone) => (
          <Tooltip key={tone} label={TONE_NAMES[tone]}>
            <button
              type="button"
              role="radio"
              aria-checked={session.tone === tone}
              aria-label={TONE_NAMES[tone]}
              className={s.swatch}
              style={{ "--swatch": toneColor(tone) } as never}
              onClick={() => session.setTone(tone)}
            />
          </Tooltip>
        ))}
      </div>
      <div className={s.group}>
        <ZoomButton
          label="Cofnij"
          onClick={session.undo}
          disabled={!session.canUndo}
        >
          <Undo2 size={17} />
        </ZoomButton>
        <ZoomButton
          label="Usuń zaznaczone"
          onClick={session.removeSelected}
          disabled={!session.selected}
        >
          <Trash2 size={17} />
        </ZoomButton>
        <ZoomButton label="Wyczyść rysunek" onClick={session.clear}>
          <Eraser size={17} />
        </ZoomButton>
      </div>
      {session.isFull ? (
        <span className={s.note}>Rysunek jest pełny.</span>
      ) : session.tool === "scale" && !session.scaleSegment ? (
        <span className={s.note}>
          Przeciągnij wzdłuż odcinka o znanej długości.
        </span>
      ) : session.tool === "select" ? null : session.tool === "line" ||
        session.tool === "arrow" ? (
        <span className={s.note}>
          Zacznij od końca zaznaczonej, by dodać odcinek.
        </span>
      ) : null}
    </div>
  );
}

/** Asks for a label's text where the GM tapped. */
export function TextPrompt({
  onAdd,
  onCancel,
}: { onAdd: (text: string) => void; onCancel: () => void }) {
  const [text, setText] = useState("");
  return (
    <form
      className={s.prompt}
      onSubmit={(event) => {
        event.preventDefault();
        onAdd(text);
      }}
    >
      <TextInput
        // biome-ignore lint/a11y/noAutofocus: the GM has just tapped where the label goes
        autoFocus
        aria-label="Napis"
        placeholder="Napis na obrazie"
        maxLength={MAX_LABEL}
        value={text}
        onChange={(event) => setText(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") onCancel();
        }}
      />
      <Button type="submit" disabled={!text.trim()}>
        Dodaj napis
      </Button>
      <Button variant="subtle" onClick={onCancel}>
        Anuluj
      </Button>
    </form>
  );
}

/** Asks how long the measured segment really is and turns it into the map's scale. */
export function ScalePrompt({
  segment,
  map,
  onScale,
  onCancel,
}: {
  segment: number[];
  map: NoteMap;
  onScale: (map: NoteMap) => void;
  onCancel: () => void;
}) {
  const pixels = pixelLength(segment);
  const [length, setLength] = useState(
    map.perPx ? Math.round(pixels * map.perPx * 10) / 10 : 10,
  );
  const [unit, setUnit] = useState<MapUnit>(map.unit);
  return (
    <form
      className={s.prompt}
      onSubmit={(event) => {
        event.preventDefault();
        const perPx = scaleFrom(pixels, length);
        if (perPx) onScale({ ...map, perPx, unit });
      }}
    >
      <span className={s.promptLabel}>Ten odcinek to</span>
      <NumberInput
        aria-label="Długość odcinka"
        className={s.length}
        value={length}
        onChange={setLength}
        min={0.1}
        max={100_000}
        decimals={1}
      />
      <Select
        aria-label="Jednostka"
        className={s.unit}
        value={unit}
        onChange={(value) => setUnit(value as MapUnit)}
        options={MAP_UNITS.map((value) => ({
          value,
          label: UNIT_LABELS[value],
        }))}
      />
      <Button type="submit" disabled={!(length > 0)}>
        Ustaw skalę
      </Button>
      <Button variant="subtle" onClick={onCancel}>
        Anuluj
      </Button>
    </form>
  );
}
