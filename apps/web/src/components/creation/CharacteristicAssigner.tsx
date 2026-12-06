/**
 * Why: splits the starting characteristic pool without inputs. Every characteristic always holds one
 * value; dragging a value onto another characteristic swaps the two, so the pool can't be broken.
 * Pointer events cover mouse and touch; clicking (or Enter on) two values in turn swaps them too.
 * Use in: the characteristics step of the creation wizard.
 */
import {
  type BaseCharacteristics,
  swapCharacteristics,
} from "@/domain/character/creation";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
import { Button, Group, PlainButton, Stack, Text, Tooltip } from "@/ui";
import { GripVertical, RotateCcw } from "lucide-react";
import { type PointerEvent, useRef, useState } from "react";
import s from "./CharacteristicAssigner.module.css";

const TOOLTIPS: Record<Characteristic, string> = {
  WS: GAME_TOOLTIPS.ws,
  BS: GAME_TOOLTIPS.bs,
  STR: GAME_TOOLTIPS.str,
  AGY: GAME_TOOLTIPS.agy,
  STA: GAME_TOOLTIPS.sta,
  INT: GAME_TOOLTIPS.int,
  SPT: GAME_TOOLTIPS.spt,
  PER: GAME_TOOLTIPS.per,
  CHA: GAME_TOOLTIPS.cha,
};

/** Pointer travel (px) that turns a press into a drag. */
const DRAG_THRESHOLD = 5;

interface Drag {
  from: Characteristic;
  over: Characteristic | null;
  dx: number;
  dy: number;
}

interface CharacteristicAssignerProps {
  values: BaseCharacteristics;
  recommended: BaseCharacteristics;
  className: string;
  onChange: (values: BaseCharacteristics) => void;
}

export function CharacteristicAssigner({
  values,
  recommended,
  className,
  onChange,
}: CharacteristicAssignerProps) {
  const tiles = useRef(new Map<Characteristic, HTMLElement>());
  const press = useRef<{ x: number; y: number } | null>(null);
  // The browser still fires a click after a drag; it must not select the value.
  const skipClick = useRef(false);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [selected, setSelected] = useState<Characteristic | null>(null);

  const isRecommended = CHARACTERISTICS.every(
    (c) => values[c] === recommended[c],
  );

  const tileAt = (x: number, y: number) =>
    CHARACTERISTICS.find((c) => {
      const box = tiles.current.get(c)?.getBoundingClientRect();
      return (
        box &&
        x >= box.left &&
        x <= box.right &&
        y >= box.top &&
        y <= box.bottom
      );
    }) ?? null;

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    press.current = { x: event.clientX, y: event.clientY };
    skipClick.current = false;
  };
  const onPointerMove = (
    event: PointerEvent<HTMLButtonElement>,
    from: Characteristic,
  ) => {
    if (!press.current || !event.isPrimary) return;
    const dx = event.clientX - press.current.x;
    const dy = event.clientY - press.current.y;
    if (!drag && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    skipClick.current = true;
    setSelected(null);
    setDrag({ from, over: tileAt(event.clientX, event.clientY), dx, dy });
  };
  const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary) return;
    const target = tileAt(event.clientX, event.clientY);
    if (drag && target && target !== drag.from)
      onChange(swapCharacteristics(values, drag.from, target));
    cancelDrag();
  };
  const cancelDrag = () => {
    press.current = null;
    setDrag(null);
  };

  const onValueClick = (characteristic: Characteristic) => {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    if (selected && selected !== characteristic)
      onChange(swapCharacteristics(values, selected, characteristic));
    setSelected(selected ? null : characteristic);
  };

  return (
    <Stack gap="md">
      <Group justify="space-between" gap="sm">
        <Text size="sm" color="muted" style={{ flex: "1 1 260px" }}>
          Przeciągnij wartość na inną cechę, aby zamienić je miejscami. Możesz
          też kliknąć kolejno dwie wartości.
        </Text>
        <Button
          variant="default"
          size="xs"
          leftSection={<RotateCcw size={14} />}
          disabled={isRecommended}
          onClick={() => {
            setSelected(null);
            onChange(recommended);
          }}
        >
          {isRecommended
            ? `Zalecane: ${className}`
            : `Przywróć zalecane: ${className}`}
        </Button>
      </Group>
      <div className={s.grid}>
        {CHARACTERISTICS.map((c) => {
          const dragging = drag?.from === c;
          return (
            <div
              key={c}
              ref={(node) => {
                if (node) tiles.current.set(c, node);
                else tiles.current.delete(c);
              }}
              className={s.tile}
              data-over={(drag?.over === c && !dragging) || undefined}
            >
              <Tooltip label={TOOLTIPS[c]} width={460}>
                <div className={s.name}>
                  <Text weight="bold">{c}</Text>
                  <Text size="xs" color="muted">
                    {CHARACTERISTIC_NAMES[c]}
                  </Text>
                </div>
              </Tooltip>
              <PlainButton
                className={s.value}
                aria-label={`${c} (${CHARACTERISTIC_NAMES[c]}): ${values[c]}`}
                aria-pressed={selected === c}
                data-dragging={dragging || undefined}
                style={
                  dragging
                    ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` }
                    : undefined
                }
                onPointerDown={onPointerDown}
                onPointerMove={(event) => onPointerMove(event, c)}
                onPointerUp={onPointerUp}
                onPointerCancel={cancelDrag}
                onClick={() => onValueClick(c)}
                onKeyDown={(event) => {
                  skipClick.current = false;
                  if (event.key === "Escape") setSelected(null);
                }}
              >
                <GripVertical size={14} className={s.grip} aria-hidden />
                {values[c]}
              </PlainButton>
            </div>
          );
        })}
      </div>
    </Stack>
  );
}
