import { useMergeRefs } from "@floating-ui/react";
/**
 * Why: a scrolling part of a view that shows whether there is more above and below: a shadow at that edge.
 * Watched on the DOM, so scrolling renders nothing.
 * Use in: the leaves of GmScreen, the creation wizard's columns. Its height comes from outside.
 * Keep out: what scrolls inside, and scrolling by itself (GmBoard, rowDrag).
 */
import { type ReactNode, type Ref, useLayoutEffect, useRef } from "react";
import { cx } from "../primitives/styleProps";
import s from "./ScrollShade.module.css";

export function ScrollShade({
  className,
  scrollerClassName,
  scrollerRef,
  onPage,
  children,
}: {
  className?: string;
  scrollerClassName?: string;
  /** What scrolls, for a caller that opens it at some place. */
  scrollerRef?: Ref<HTMLDivElement>;
  /** Straight on the page, without a card around: the shade fades out to the sides too. */
  onPage?: boolean;
  children: ReactNode;
}) {
  const host = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const areaRef = useMergeRefs([scroller, scrollerRef]);
  const content = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const area = scroller.current;
    if (!area || !content.current) return;
    /** Less than this is only the margin under the last thing. */
    const MARGIN = 16;
    const look = () => {
      const { scrollTop, scrollHeight, clientHeight } = area;
      host.current?.toggleAttribute("data-above", scrollTop > 2);
      host.current?.toggleAttribute(
        "data-below",
        scrollHeight - clientHeight - scrollTop > MARGIN,
      );
    };
    look();
    area.addEventListener("scroll", look, { passive: true });
    const observer = new ResizeObserver(look);
    observer.observe(area);
    observer.observe(content.current);
    return () => {
      area.removeEventListener("scroll", look);
      observer.disconnect();
    };
  }, []);
  return (
    <div ref={host} className={cx(s.host, onPage && s.onPage, className)}>
      <div ref={areaRef} className={cx(s.scroller, scrollerClassName)}>
        <div ref={content}>{children}</div>
      </div>
    </div>
  );
}
