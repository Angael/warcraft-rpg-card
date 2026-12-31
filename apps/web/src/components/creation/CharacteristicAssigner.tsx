/**
 * Why: splits the starting characteristic pool without inputs. Every characteristic always holds one
 * value and only trades it with another, so the pool can't be broken: + and − trade with the nearest
 * value, dragging a value onto another tile (or clicking two in turn) swaps those two.
 * Pointer events cover mouse and touch.
 * Use in: the characteristics step of the creation wizard.
 */
import {
  type BaseCharacteristics,
  stepCharacteristic,
  swapCharacteristics,
} from "@/domain/character/creation";
import { CHARACTERISTIC_TOOLTIPS } from "@/lib/gameTooltips";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
import {
  Button,
  Group,
  IconButton,
  PlainButton,
  Stack,
  Text,
  Tooltip,
} from "@/ui";
import { Minus, Plus, RotateCcw, Star } from "lucide-react";
import { type PointerEvent, useRef, useState } from "react";
import s from "./CharacteristicAssigner.module.css";

/** Pointer travel (px) that turns a press into a drag. */
const DRAG_THRESHOLD = 5;
/** How many of the class's top characteristics are marked. */
const KEY_COUNT = 3;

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
  /** Values with the bonuses of the race, origin, class and path. */
  totals?: BaseCharacteristics;
  onChange: (values: BaseCharacteristics) => void;
}

export function CharacteristicAssigner({
  values,
  recommended,
  className,
  totals,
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
  const keyValue = Object.values(recommended).sort((a, b) => b - a)[
    KEY_COUNT - 1
  ]!;

  const change = (next: BaseCharacteristics) => {
    setSelected(null);
    onChange(next);
  };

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
          Plus i minus zamieniają wartość z najbliższą inną. Możesz też
          przeciągnąć wartość na inną cechę albo kliknąć kolejno dwie.
        </Text>
        <Button
          variant="default"
          size="xs"
          leftSection={<RotateCcw size={14} />}
          disabled={isRecommended}
          onClick={() => change(recommended)}
        >
          {isRecommended
            ? `Zalecane: ${className}`
            : `Przywróć zalecane: ${className}`}
        </Button>
      </Group>
      <div className={s.grid}>
        {CHARACTERISTICS.map((c) => {
          const dragging = drag?.from === c;
          const step = (direction: 1 | -1) => {
            const next = stepCharacteristic(values, c, direction, recommended);
            return (
              <IconButton
                variant="light"
                size={40}
                tooltip={null}
                aria-label={`${c}: ${direction > 0 ? "zwiększ" : "zmniejsz"}`}
                disabled={!next}
                onClick={() => next && change(next)}
              >
                {direction > 0 ? <Plus size={16} /> : <Minus size={16} />}
              </IconButton>
            );
          };
          const total = totals?.[c] ?? values[c];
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
              <Tooltip label={CHARACTERISTIC_TOOLTIPS[c]} width={460}>
                <div className={s.name}>
                  <Text weight="bold" className={s.short}>
                    {c}
                    {recommended[c] >= keyValue ? (
                      <Star
                        size={13}
                        role="img"
                        aria-label={`Ważna: ${className}`}
                      />
                    ) : null}
                  </Text>
                  <Text size="xs" color="muted">
                    {CHARACTERISTIC_NAMES[c]}
                  </Text>
                </div>
              </Tooltip>
              <div className={s.stepper}>
                {step(-1)}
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
                  {values[c]}
                </PlainButton>
                {step(1)}
              </div>
              <Text size="xs" color="muted" className={s.total}>
                {total === values[c] ? (
                  "bez bonusów"
                ) : (
                  <>
                    z bonusami <strong>{total}</strong>
                  </>
                )}
              </Text>
            </div>
          );
        })}
      </div>
    </Stack>
  );
}
