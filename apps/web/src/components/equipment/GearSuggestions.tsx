/**
 * Why: handbook items under the field that adds to the inventory. They are only an offer: Enter adds what is written
 * unless an item is marked, by the arrows or because its whole name is written. Escape closes the list. Focus never
 * leaves the field, which points at the marked item (aria-activedescendant).
 * Use in: GearAdd. Keep out: which items fit and what they bring (domain/character/gearCatalog.ts).
 */
import {
  type CatalogItem,
  namedItem,
  suggestGear,
} from "@/domain/character/gearCatalog";
import { decimal } from "@/lib/decimal";
import type { GearItem } from "@/types/schemas";
import { PlainButton, cx } from "@/ui";
import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  size,
  useFloating,
} from "@floating-ui/react";
import { type KeyboardEvent, useId, useMemo, useState } from "react";
import s from "./GearSuggestions.module.css";
import { gearIcon } from "./gearTypes";

const facts = ({ damage, armorValue, blockChance, weight }: CatalogItem) =>
  [
    damage,
    armorValue ? `pancerz ${decimal(armorValue)}` : null,
    blockChance ? `blok ${blockChance}%` : null,
    weight ? `${decimal(weight)} j` : null,
  ]
    .filter(Boolean)
    .join(" · ");

/** `field` goes on the input, `list` next to it. `marked` is the item that adding takes. */
export function useGearSuggestions(
  written: Pick<GearItem, "name" | "notes">,
  onPick: (item: CatalogItem) => void,
) {
  const { name } = written;
  const listId = useId();
  const [open, setOpen] = useState(false);
  /** Chosen with the arrows (pointing with the mouse must not change what Enter adds); null = nothing yet, -1 = back on the written text. */
  const [index, setIndex] = useState<number | null>(null);
  const items = useMemo(() => (open ? suggestGear(name) : []), [open, name]);
  const isOpen = items.length > 0;
  const named = namedItem(items, written);
  const current = index ?? (named ? items.indexOf(named) : -1);
  const { refs, floatingStyles } = useFloating({
    open: isOpen,
    placement: "bottom-start",
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(4),
      flip({ padding: 8 }),
      size({
        padding: 8,
        apply: ({ rects, elements }) => {
          elements.floating.style.width = `${Math.max(rects.reference.width, 340)}px`;
        },
      }),
      shift({ padding: 8 }),
    ],
  });

  const onKeyDown = (event: KeyboardEvent) => {
    if (!isOpen || event.nativeEvent.isComposing) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      // One more stop than there are items: the written text itself.
      const stops = items.length + 1;
      setIndex(((current + 1 + step + stops) % stops) - 1);
    } else if (event.key === "Escape") setOpen(false);
    else return;
    event.preventDefault();
    event.stopPropagation();
  };

  const optionId = (i: number) => `${listId}-${i}`;
  return {
    marked: items[current],
    close: () => setOpen(false),
    /** The text changed. */
    reopen: () => {
      setOpen(true);
      setIndex(null);
    },
    field: {
      role: "combobox",
      "aria-autocomplete": "list" as const,
      "aria-expanded": isOpen,
      "aria-controls": isOpen ? listId : undefined,
      "aria-activedescendant": items[current] ? optionId(current) : undefined,
      onKeyDown,
      onBlur: () => setOpen(false),
    },
    setReference: refs.setReference,
    list: isOpen ? (
      <FloatingPortal>
        {/* biome-ignore lint/a11y/useFocusableInteractive: focus stays in the field */}
        <div
          ref={refs.setFloating}
          className={s.list}
          style={floatingStyles}
          id={listId}
          // biome-ignore lint/a11y/useSemanticElements: the list of the combobox
          role="listbox"
          aria-label="Przedmioty z podręcznika"
          // A press must not take the focus from the field.
          onMouseDown={(event) => event.preventDefault()}
        >
          {items.map((item, i) => {
            const Icon = gearIcon(item);
            return (
              <PlainButton
                key={item.name}
                id={optionId(i)}
                // biome-ignore lint/a11y/useSemanticElements: an option of the list above
                role="option"
                tabIndex={-1}
                aria-selected={i === current}
                className={cx(s.option, i === current && s.current)}
                onClick={() => onPick(item)}
              >
                <Icon size={16} aria-hidden />
                <span className={s.name}>{item.name}</span>
                <span className={s.facts}>{facts(item)}</span>
                {item.notes ? (
                  <span className={s.notes}>{item.notes}</span>
                ) : null}
              </PlainButton>
            );
          })}
        </div>
      </FloatingPortal>
    ) : null,
  };
}
