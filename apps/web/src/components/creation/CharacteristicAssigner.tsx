import type { CharacteristicUse } from "@/domain/character/characteristicUse";
/**
 * Why: splits the starting characteristic pool without inputs. Every characteristic always holds one
 * value and only trades it with another, so the pool can't be broken: + and − trade with the nearest
 * value, dragging a value onto another tile (or clicking two in turn) swaps those two.
 * Pointer events cover mouse and touch. Above each characteristic a bar shows how many of the character's
 * abilities count from it.
 * Use in: the characteristics step of the creation wizard.
 */
import {
  type BaseCharacteristics,
  stepCharacteristic,
  swapCharacteristics,
} from "@/domain/character/creation";
import {
  type CharacterDerived,
  sourceLabel,
} from "@/domain/engine/characterDerived";
import { CHARACTERISTIC_TOOLTIPS } from "@/lib/gameTooltips";
import { signed } from "@/lib/signed";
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
import { Minus, Plus, RotateCcw } from "lucide-react";
import { type CSSProperties, type PointerEvent, useRef, useState } from "react";
import s from "./CharacteristicAssigner.module.css";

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
  /** The character with these values: totals and where the bonuses come from. */
  derived?: CharacterDerived;
  /** Its chance for Umiejętności Magiczne. */
  um?: number;
  /** Which abilities count from which characteristic. */
  use?: CharacteristicUse | null;
  onChange: (values: BaseCharacteristics) => void;
}

export function CharacteristicAssigner({
  values,
  recommended,
  className,
  derived,
  um,
  use,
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

  const highest = Math.max(
    1,
    ...CHARACTERISTICS.map(
      (c) =>
        (use?.uses[c].direct.length ?? 0) + (use?.uses[c].viaUm.length ?? 0),
    ),
  );

  return (
    <Stack gap="md">
      {use ? <UseSummary use={use} um={um} /> : null}
      <div className={s.row}>
        {CHARACTERISTICS.map((c) => {
          const dragging = drag?.from === c;
          const step = (direction: 1 | -1) => {
            const next = stepCharacteristic(values, c, direction, recommended);
            return (
              <IconButton
                variant="light"
                size={40}
                className={s.step}
                tooltip={null}
                aria-label={`${c}: ${direction > 0 ? "zwiększ" : "zmniejsz"}`}
                disabled={!next}
                onClick={() => next && change(next)}
              >
                {direction > 0 ? <Plus size={18} /> : <Minus size={18} />}
              </IconButton>
            );
          };
          const own = derived?.characteristics[c];
          const total = own?.total ?? values[c];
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
              {use ? <UseBar c={c} use={use} highest={highest} /> : null}
              <Tooltip label={CHARACTERISTIC_TOOLTIPS[c]} width={460}>
                <div className={s.name}>
                  <Text weight="bold">{c}</Text>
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
              <div className={s.total}>
                {own && total !== values[c] ? (
                  <Tooltip
                    title={`${CHARACTERISTIC_NAMES[c]}: ${total}`}
                    label={[
                      `${values[c]} z Twojego podziału`,
                      ...own.grants.parts.map(
                        ({ sourceId, amount }) =>
                          `${signed(amount)} ${sourceLabel(sourceId, derived.modifierLabels)}`,
                      ),
                    ].join("\n")}
                  >
                    <span className={s.sum}>
                      {signed(total - values[c])} = <strong>{total}</strong>
                    </span>
                  </Tooltip>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      <Group justify="space-between" gap="sm">
        <Text size="sm" color="muted">
          Przeciągnij liczbę na inną, żeby zamienić je miejscami.
        </Text>
        <Button
          variant="default"
          size="sm"
          leftSection={<RotateCcw size={14} />}
          disabled={isRecommended}
          onClick={() => change(recommended)}
        >
          {isRecommended
            ? `Zalecane: ${className}`
            : `Przywróć zalecane: ${className}`}
        </Button>
      </Group>
    </Stack>
  );
}

const SHOWN_NAMES = 14;
const list = (names: readonly string[]) =>
  names.length > SHOWN_NAMES
    ? `${names.slice(0, SHOWN_NAMES).join(", ")} i ${names.length - SHOWN_NAMES} innych`
    : names.join(", ");

/** What UM is made of and whether this character needs it; then what the bars count. */
function UseSummary({ use, um }: { use: CharacteristicUse; um?: number }) {
  const { from, names } = use.um;
  return (
    <div className={s.summary}>
      <p>
        {names.length ? (
          <>
            <Tooltip title="Zdolności z UM" label={list(names)}>
              <span className={s.um}>
                UM{um === undefined ? null : ` ${um}%`}
              </span>
            </Tooltip>{" "}
            (Umiejętności Magiczne) rośnie z <strong>{from.join(" i ")}</strong>
            . Używa ich {names.length} z {use.abilities} zdolności, które masz
            lub możesz kupić.
          </>
        ) : (
          <>
            Ta postać <strong>nie używa UM</strong> (Umiejętności Magicznych) w
            żadnej z {use.abilities} zdolności, które ma lub może kupić.
          </>
        )}
      </p>
      <p className={s.legend}>
        <span>Ile Twoich zdolności liczy się z cechy:</span>
        <span className={s.key} data-kind="direct">
          wprost
        </span>
        {names.length ? (
          <span className={s.key} data-kind="um">
            przez UM
          </span>
        ) : null}
      </p>
    </div>
  );
}

function UseBar({
  c,
  use,
  highest,
}: { c: Characteristic; use: CharacteristicUse; highest: number }) {
  const { direct, viaUm } = use.uses[c];
  const count = direct.length + viaUm.length;
  if (!count) return <div className={s.use} />;
  const size = (names: readonly string[]) =>
    ({ "--part": names.length / highest }) as CSSProperties;
  return (
    <Tooltip
      title={`Zdolności z ${c}: ${count}`}
      label={[
        direct.length ? `Wprost: ${list(direct)}` : "",
        viaUm.length ? `Przez UM: ${list(viaUm)}` : "",
      ]
        .filter(Boolean)
        .join("\n\n")}
    >
      <div className={s.use}>
        <span className={s.count}>{count}</span>
        {viaUm.length ? (
          <span className={s.bar} data-kind="um" style={size(viaUm)} />
        ) : null}
        {direct.length ? (
          <span className={s.bar} data-kind="direct" style={size(direct)} />
        ) : null}
      </div>
    </Tooltip>
  );
}
