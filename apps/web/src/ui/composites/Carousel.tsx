/**
 * Why: a row of things wider than its place that everyone can swipe: with a finger, by dragging with the mouse, with
 * a touchpad or Shift + wheel, and with arrow buttons for those who do not guess. Embla moves the row; a click at the
 * end of a drag is not a click on the thing under it.
 * Use in: galleries, portrait rails, filmstrips. `useCarousel` holds the state, `Carousel` is the row (its children
 * are the slides: `<li>` in the default list), `CarouselArrows` goes wherever the head of the section is.
 * Keep out: rows with drag and drop of their own (HandoutGallery), and rows of tabs (native scrolling is enough).
 */
import type { EmblaCarouselType, EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { IconButton, type IconButtonProps, cx } from "../primitives";
import s from "./Carousel.module.css";

/** The row is dragged freely, so Embla's chosen page is not where it stands: the position decides what is beside it. */
const pagesBeside = (api: EmblaCarouselType) => {
  const position = api.scrollProgress();
  const pages = api.scrollSnapList();
  return {
    previous: pages.filter((page) => page < position - 0.005).length - 1,
    next: pages.findIndex((page) => page > position + 0.005),
  };
};

const turn = (
  api: EmblaCarouselType | undefined,
  side: "previous" | "next",
) => {
  const page = api ? pagesBeside(api)[side] : -1;
  if (page >= 0) api?.scrollTo(page);
};

const OPTIONS: EmblaOptionsType = {
  align: "start",
  containScroll: "trimSnaps",
  dragFree: true,
  // An arrow turns a whole page: as many slides as fit.
  slidesToScroll: "auto",
  // For revealSlide: a slide cut off at the edge is not in view.
  inViewThreshold: 0.95,
  // A row that fits is not pulled around.
  watchDrag: (api) => api.scrollSnapList().length > 1,
  breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
};
const PLUGINS = [WheelGesturesPlugin()];

export interface CarouselState {
  viewportRef: (node: HTMLElement | null) => void;
  api: EmblaCarouselType | undefined;
  hasPrevious: boolean;
  hasNext: boolean;
}

/** Turns to the page with this slide, unless it is on screen already. */
export function revealSlide(api: EmblaCarouselType, index: number) {
  if (api.slidesInView().includes(index)) return;
  const pages = api.internalEngine().slideRegistry;
  const page = pages.findIndex((slides) => slides.includes(index));
  if (page >= 0) api.scrollTo(page);
}

/** `options` is read by value, so an inline object is fine. */
export function useCarousel(options?: EmblaOptionsType): CarouselState {
  const [viewportRef, api] = useEmblaCarousel(
    {
      ...OPTIONS,
      ...options,
      breakpoints: { ...OPTIONS.breakpoints, ...options?.breakpoints },
    },
    PLUGINS,
  );
  const [edges, setEdges] = useState({ hasPrevious: false, hasNext: false });
  useEffect(() => {
    if (!api) return;
    const look = () => {
      const { previous, next } = pagesBeside(api);
      const hasPrevious = previous >= 0;
      const hasNext = next >= 0;
      setEdges((old) =>
        old.hasPrevious === hasPrevious && old.hasNext === hasNext
          ? old
          : { hasPrevious, hasNext },
      );
    };
    look();
    api.on("scroll", look).on("reInit", look);
    return () => {
      api.off("scroll", look).off("reInit", look);
    };
  }, [api]);
  return { viewportRef, api, ...edges };
}

export function Carousel({
  carousel,
  as: Row = "ul",
  className,
  rowClassName,
  children,
  ...aria
}: {
  carousel: CarouselState;
  as?: "ul" | "div";
  /** The window the row moves in. Its padding is room for lifted slides and their shadows. */
  className?: string;
  /** The row itself: its `gap`. */
  rowClassName?: string;
  "aria-busy"?: boolean;
  children: ReactNode;
}) {
  const { viewportRef, hasPrevious, hasNext } = carousel;
  return (
    <div
      ref={viewportRef}
      className={cx(s.viewport, className)}
      data-previous={hasPrevious || undefined}
      data-next={hasNext || undefined}
    >
      <Row className={cx(s.row, rowClassName)} {...aria}>
        {children}
      </Row>
    </div>
  );
}

/** Gone when everything fits. */
export function CarouselArrows({
  carousel: { api, hasPrevious, hasNext },
  variant = "default",
  className,
}: {
  carousel: CarouselState;
  variant?: IconButtonProps["variant"];
  className?: string;
}) {
  if (!hasPrevious && !hasNext) return null;
  return (
    <span className={s.arrows}>
      <IconButton
        variant={variant}
        className={className}
        onClick={() => turn(api, "previous")}
        disabled={!hasPrevious}
        tooltip="Poprzednie"
      >
        <ChevronLeft size={18} />
      </IconButton>
      <IconButton
        variant={variant}
        className={className}
        onClick={() => turn(api, "next")}
        disabled={!hasNext}
        tooltip="Następne"
      >
        <ChevronRight size={18} />
      </IconButton>
    </span>
  );
}
