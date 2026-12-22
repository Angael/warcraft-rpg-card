/**
 * Why: a scrolling part of the GM's screen that shows whether there is more above and below: a shadow at that edge.
 * Watched on the DOM, so scrolling renders nothing.
 * Use in: the leaves of GmScreen. Keep out: what scrolls inside, and scrolling by itself (GmBoard, rowDrag).
 */
import { cx } from "@/ui";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import s from "./ScrollShade.module.css";

export function ScrollShade({
  className,
  scrollerClassName,
  children,
}: {
  className?: string;
  scrollerClassName?: string;
  children: ReactNode;
}) {
  const host = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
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
    <div ref={host} className={cx(s.host, className)}>
      <div ref={scroller} className={cx(s.scroller, scrollerClassName)}>
        <div ref={content}>{children}</div>
      </div>
    </div>
  );
}
