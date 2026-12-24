/**
 * Why: a DragOverlay starts at the dragged element's top-left corner, so a ghost smaller than that element (a tile, a wide row) hangs off the cursor by as much as the grab point was from that corner; `ghostAtPointer` keeps the ghost's grip point under the pointer.
 * Use in: every DragOverlay whose content is not the dragged element's size. Portal that overlay to <body> too: a fixed overlay inside a `transform`/`filter`/size-container ancestor is placed against that ancestor, not the screen.
 */
import type { Modifier } from "@dnd-kit/core";
import { getEventCoordinates } from "@dnd-kit/utilities";

/** The point of the ghost that stays under the pointer, from its top-left corner. */
export const ghostAtPointer =
  (grip = { x: 18, y: 18 }): Modifier =>
  ({ activatorEvent, activeNodeRect, transform }) => {
    const pointer = activatorEvent && getEventCoordinates(activatorEvent);
    if (!pointer || !activeNodeRect) return transform;
    return {
      ...transform,
      x: transform.x + pointer.x - activeNodeRect.left - grip.x,
      y: transform.y + pointer.y - activeNodeRect.top - grip.y,
    };
  };
