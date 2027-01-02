/**
 * Why: everything a hand can do to a picture: wheel and trackpad zoom to the cursor, drag (also with the middle button) with a little glide,
 * pinch, double click or double tap, keyboard, quarter turns, and a sideways swipe when there is a next picture. The
 * picture keeps filling its frame when the frame changes size.
 * Use in: ZoomStage (the frame) and ZoomControls (the buttons), tied together by one `useZoom`; Lightbox and any
 * page that shows a picture in place. Keep out: geometry (zoomMath) and what the picture is.
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  type Point,
  type Size,
  type ZoomView,
  closeUpScale,
  fitScale,
  keepInFrame,
  maxScale,
  turned,
  zoomAt,
} from "./zoomMath";

type State = {
  /** Null = the whole picture in the frame, whatever the frame's size. */
  view: ZoomView | null;
  quarterTurns: number;
  /** How far the picture follows a sideways swipe. */
  slide: number;
  motion: "none" | "quick" | "glide";
};

const START: State = { view: null, quarterTurns: 0, slide: 0, motion: "none" };
const STEP = 1.5;
const PAN_KEY_STEP = 80;
const SWIPE = 48;
const TAP_TRAVEL = 6;
const DOUBLE_TAP_MS = 320;

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const middle = (a: Point, b: Point) => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
});

export type ZoomOptions = {
  /** Another picture starts whole again. */
  pictureKey: string;
  picture: Size;
  maxUpscale?: number;
  /** A sideways swipe over a whole picture: 1 = next, -1 = previous. */
  onSwipe?: (direction: 1 | -1) => void;
  /** A click beside the picture. */
  onClickBeside?: () => void;
};

export function useZoom(options: ZoomOptions) {
  const { pictureKey, picture, maxUpscale = 2 } = options;
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [frame, setFrame] = useState<Size>({ width: 0, height: 0 });
  const [state, setState] = useState(START);
  const [shownKey, setShownKey] = useState(pictureKey);
  if (shownKey !== pictureKey) {
    setShownKey(pictureKey);
    setState(START);
  }

  const sides = turned(picture, state.quarterTurns);
  const fit = fitScale(frame, sides, maxUpscale);
  const view = state.view
    ? keepInFrame(state.view, fit, sides)
    : { scale: fit, x: 0, y: 0 };
  const isWhole = state.view === null;

  // The listeners below live as long as the frame, so they read the latest values from here.
  const now = useRef({ options, state, view, fit, sides });
  now.current = { options, state, view, fit, sides };

  const update = useCallback((change: Partial<State>) => {
    // Several events can come before the next render.
    const state = { ...now.current.state, ...change };
    now.current.state = state;
    if (state.view) now.current.view = state.view;
    setState(state);
  }, []);

  const move = useCallback(
    (next: ZoomView, motion: State["motion"]) => {
      const { fit, sides } = now.current;
      const scale = Math.min(next.scale, maxScale(fit));
      if (scale <= fit * 1.001) {
        update({ view: null, motion });
        now.current.view = { scale: fit, x: 0, y: 0 };
      } else
        update({ view: keepInFrame({ ...next, scale }, fit, sides), motion });
    },
    [update],
  );

  const zoomTo = useCallback(
    (
      scale: number,
      at: Point = { x: 0, y: 0 },
      motion: State["motion"] = "quick",
    ) => {
      const { view, fit } = now.current;
      const target = Math.min(Math.max(scale, fit), maxScale(fit));
      move(zoomAt(view, target, at), motion);
    },
    [move],
  );
  const zoomIn = () => zoomTo(now.current.view.scale * STEP);
  const zoomOut = () => zoomTo(now.current.view.scale / STEP);
  /** Brings a part of the picture (in its own pixels, unturned) to the middle, as close as it fits. */
  const showArea = useCallback(
    (
      area: { left: number; top: number; right: number; bottom: number },
      motion: State["motion"] = "glide",
    ) => {
      const { fit, options } = now.current;
      const { clientWidth = 0, clientHeight = 0 } = element ?? {};
      const scale = Math.max(
        fit,
        Math.min(
          clientWidth / (area.right - area.left),
          clientHeight / (area.bottom - area.top),
          maxScale(fit),
        ),
      );
      const { width, height } = options.picture;
      move(
        {
          scale,
          x: (width / 2 - (area.left + area.right) / 2) * scale,
          y: (height / 2 - (area.top + area.bottom) / 2) * scale,
        },
        motion,
      );
    },
    [element, move],
  );
  const showWhole = () => update({ view: null, motion: "quick" });
  const toggleCloseUp = useCallback(
    (at?: Point) => {
      const { state, fit } = now.current;
      if (state.view) update({ view: null, motion: "quick" });
      else zoomTo(closeUpScale(fit), at);
    },
    [update, zoomTo],
  );
  // Counted up, never back to 0, so the picture always turns the same way.
  const turn = () =>
    update({
      view: null,
      quarterTurns: now.current.state.quarterTurns + 1,
      motion: "quick",
    });

  /** Handles a key and says so; the caller keeps the rest (arrows page when the picture is whole). */
  const onKey = (event: {
    key: string;
    ctrlKey: boolean;
    metaKey: boolean;
    altKey: boolean;
  }): boolean => {
    if (event.ctrlKey || event.metaKey || event.altKey) return false;
    const { state, view } = now.current;
    const pan = (x: number, y: number) => {
      if (!state.view) return false;
      move({ ...view, x: view.x + x, y: view.y + y }, "quick");
      return true;
    };
    switch (event.key) {
      case "+":
      case "=":
        zoomIn();
        return true;
      case "-":
      case "_":
        zoomOut();
        return true;
      case "0":
        showWhole();
        return true;
      case "1":
        zoomTo(1);
        return true;
      case "r":
      case "R":
        turn();
        return true;
      case "ArrowLeft":
        return pan(PAN_KEY_STEP, 0);
      case "ArrowRight":
        return pan(-PAN_KEY_STEP, 0);
      case "ArrowUp":
        return pan(0, PAN_KEY_STEP);
      case "ArrowDown":
        return pan(0, -PAN_KEY_STEP);
      default:
        return false;
    }
  };

  useLayoutEffect(() => {
    if (!element) return;
    const measure = () =>
      setFrame({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);

  useEffect(() => {
    if (!element) return;
    const fromMiddle = (event: { clientX: number; clientY: number }) => {
      const box = element.getBoundingClientRect();
      return {
        x: event.clientX - box.left - box.width / 2,
        y: event.clientY - box.top - box.height / 2,
      };
    };
    const isOnPicture = (at: Point) => {
      const { view, sides } = now.current;
      return (
        Math.abs(at.x - view.x) <= (sides.width * view.scale) / 2 &&
        Math.abs(at.y - view.y) <= (sides.height * view.scale) / 2
      );
    };

    const onWheel = (event: WheelEvent) => {
      const { state, view } = now.current;
      // Nothing left to zoom out of: the page scrolls on.
      if (!state.view && event.deltaY > 0 && !event.ctrlKey) return;
      event.preventDefault();
      const lines = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 33 : 1;
      const delta = event.deltaY * lines;
      // A trackpad pinch comes as small steps with ctrlKey, a mouse wheel as big ones.
      const speed = event.ctrlKey && Math.abs(delta) < 50 ? 0.01 : 0.002;
      zoomTo(
        view.scale * Math.exp(-delta * speed),
        fromMiddle(event),
        Math.abs(delta) < 50 ? "none" : "quick",
      );
    };

    const pointers = new Map<number, Point>();
    let start: Point | null = null;
    let travelled = 0;
    let pinched = false;
    /** One finger belongs to what lies over the picture (a drawing); a second one makes it a pinch. */
    let isSkipped = false;
    /** The middle button only moves the picture. */
    let isMiddle = false;
    let velocity: Point = { x: 0, y: 0 };
    let lastMove = 0;
    let lastTap: (Point & { time: number }) | null = null;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button > 1 || (event.target as Element).closest("button, a"))
        return;
      const skips =
        event.button === 0 &&
        (event.target as Element).closest("[data-zoom-skip]") !== null;
      if (skips && event.pointerType !== "touch") return;
      if (!skips) element.setPointerCapture(event.pointerId);
      const at = fromMiddle(event);
      if (!pointers.size) {
        isSkipped = skips;
        isMiddle = event.button === 1;
        start = at;
        travelled = 0;
        pinched = false;
        velocity = { x: 0, y: 0 };
      } else pinched = true;
      pointers.set(event.pointerId, at);
    };

    const onPointerMove = (event: PointerEvent) => {
      const last = pointers.get(event.pointerId);
      if (!last || !start) return;
      const at = fromMiddle(event);
      const { state, view, options } = now.current;
      const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
      pointers.set(event.pointerId, at);
      travelled = Math.max(travelled, distance(start, at));
      if (other) {
        const from = middle(last, other);
        const to = middle(at, other);
        const zoomed = zoomAt(
          view,
          (view.scale * distance(at, other)) /
            Math.max(distance(last, other), 1),
          from,
        );
        move(
          {
            ...zoomed,
            x: zoomed.x + to.x - from.x,
            y: zoomed.y + to.y - from.y,
          },
          "none",
        );
        return;
      }
      if (travelled < TAP_TRAVEL || isSkipped) return;
      if (state.view) {
        const elapsed = Math.max(event.timeStamp - lastMove, 1);
        lastMove = event.timeStamp;
        velocity = {
          x: (at.x - last.x) / elapsed,
          y: (at.y - last.y) / elapsed,
        };
        move(
          { ...view, x: view.x + at.x - last.x, y: view.y + at.y - last.y },
          "none",
        );
      } else if (options.onSwipe && !pinched)
        update({ slide: at.x - start.x, motion: "none" });
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (!pointers.delete(event.pointerId) || pointers.size || !start) return;
      const at = fromMiddle(event);
      const { state, view, options } = now.current;
      const { slide } = state;
      if (slide) update({ slide: 0, motion: "quick" });
      if (event.type === "pointercancel" || pinched || isSkipped) return;
      if (travelled >= TAP_TRAVEL) {
        lastTap = null;
        if (Math.abs(slide) > SWIPE) options.onSwipe?.(slide < 0 ? 1 : -1);
        // Held still before letting go = put down, not thrown.
        else if (state.view && event.timeStamp - lastMove < 60)
          move(
            {
              ...view,
              x: view.x + velocity.x * 140,
              y: view.y + velocity.y * 140,
            },
            "glide",
          );
        return;
      }
      if (isMiddle) return;
      if (!isOnPicture(at)) {
        options.onClickBeside?.();
        return;
      }
      if (
        lastTap &&
        event.timeStamp - lastTap.time < DOUBLE_TAP_MS &&
        distance(lastTap, at) < 30
      ) {
        lastTap = null;
        toggleCloseUp(at);
      } else lastTap = { ...at, time: event.timeStamp };
    };

    // No autoscroll where the middle button drags.
    const onMouseDown = (event: MouseEvent) => {
      if (event.button === 1) event.preventDefault();
    };

    element.addEventListener("wheel", onWheel, { passive: false });
    element.addEventListener("mousedown", onMouseDown);
    element.addEventListener("pointerdown", onPointerDown);
    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerup", onPointerEnd);
    element.addEventListener("pointercancel", onPointerEnd);
    return () => {
      element.removeEventListener("wheel", onWheel);
      element.removeEventListener("mousedown", onMouseDown);
      element.removeEventListener("pointerdown", onPointerDown);
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerup", onPointerEnd);
      element.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [element, move, toggleCloseUp, update, zoomTo]);

  return {
    frameRef: setElement,
    isReady: frame.width > 0,
    frame,
    picture,
    view,
    isWhole,
    isClosest: view.scale >= maxScale(fit) * 0.999,
    quarterTurns: state.quarterTurns,
    slide: state.slide,
    motion: state.motion,
    zoomIn,
    zoomOut,
    showWhole,
    showArea,
    toggleCloseUp,
    turn,
    onKey,
  };
}

export type Zoom = ReturnType<typeof useZoom>;
