/**
 * Why: free text that is read far more often than written (backpack, phobias). It looks like a ruled page, not
 * like a form field; click anywhere on it and type in the same spot, in the same type. The page grows only
 * with its text, so switching between reading and writing moves nothing.
 * `marks` highlight parts of the text the app understands. While editing they are tinted in place (a mirror
 * under the transparent textarea text, so the caret and selection stay native); while reading a mark may
 * show its `display` instead (a computed number) with a tooltip. A click on the read view puts the caret
 * where the click was in the source text. Interactive marks may instead open an inline control with a
 * shortcut back to the original text. Only the textarea and controls are exposed to screen readers.
 * Use in: always-visible notes saved on every keystroke. Fields in a dialog are Textarea.
 */
import {
  type MouseEvent,
  type ReactNode,
  type Ref,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { Textarea, Tooltip } from "../primitives";
import s from "./TextPad.module.css";

export type TextPadMarkTone =
  | "accent"
  | "info"
  | "magic"
  | "success"
  | "warning"
  | "danger";

/** A highlighted range of the source text, `[start, end)`. Marks must not overlap. */
export type TextPadMark = {
  start: number;
  end: number;
  tone: TextPadMarkTone;
  /** Shown instead of the source text while not editing (a computed value). */
  display?: ReactNode;
  /** Read-mode control. edit selects the original range in the textarea. */
  control?: (edit: () => void) => ReactNode;
  /** Hover hint while not editing. */
  tooltip?: ReactNode;
};

export type TextPadProps = {
  value: string;
  onChange: (value: string, caret: number) => void;
  /** Accessible name; shown above the text unless `hideLabel`. */
  label: string;
  hideLabel?: boolean;
  placeholder?: string;
  minRows?: number;
  footer?: ReactNode;
  /** Ranges of the text to highlight (see the header). */
  marks?: (value: string) => readonly TextPadMark[];
  /** `inline`: no page frame or rules, in the parent's type; for a description inside a list row. */
  variant?: "page" | "inline";
  className?: string;
  ref?: Ref<HTMLTextAreaElement>;
};

type Piece =
  | { type: "text"; start: number; text: string }
  | { type: "mark"; start: number; text: string; mark: TextPadMark };

function splitPieces(value: string, marks: readonly TextPadMark[]): Piece[] {
  const out: Piece[] = [];
  let pos = 0;
  for (const mark of marks) {
    if (mark.start < pos || mark.end <= mark.start || mark.end > value.length)
      continue;
    if (mark.start > pos)
      out.push({
        type: "text",
        start: pos,
        text: value.slice(pos, mark.start),
      });
    out.push({
      type: "mark",
      start: mark.start,
      text: value.slice(mark.start, mark.end),
      mark,
    });
    pos = mark.end;
  }
  if (pos < value.length)
    out.push({ type: "text", start: pos, text: value.slice(pos) });
  return out;
}

/** The source offset under a click on the read view, from the piece spans' `data-start`. */
function offsetAtPoint(x: number, y: number, fallback: number): number {
  const doc = document as Document & {
    caretPositionFromPoint?: (
      x: number,
      y: number,
    ) => { offsetNode: Node; offset: number } | null;
  };
  let node: Node | null = null;
  let offset = 0;
  const position = doc.caretPositionFromPoint?.(x, y);
  if (position) {
    node = position.offsetNode;
    offset = position.offset;
  } else {
    const range = document.caretRangeFromPoint?.(x, y);
    if (range) {
      node = range.startContainer;
      offset = range.startOffset;
    }
  }
  const el = (
    node?.nodeType === Node.TEXT_NODE ? node.parentElement : node
  ) as HTMLElement | null;
  const piece = el?.closest<HTMLElement>("[data-start]");
  if (!piece) {
    // Past the end of a line: the caret sits between the view's children; take the end of the one before.
    const before = el?.childNodes[offset - 1];
    if (before instanceof HTMLElement && before.dataset.start !== undefined)
      return Number(before.dataset.start) + Number(before.dataset.length);
    return fallback;
  }
  const start = Number(piece.dataset.start);
  const length = Number(piece.dataset.length);
  if (piece.dataset.display === undefined)
    return (
      start + Math.min(node?.nodeType === Node.TEXT_NODE ? offset : 0, length)
    );
  // A computed value stands for the whole source range: snap to its nearer end.
  const shown = piece.textContent?.length ?? 0;
  return offset * 2 < shown ? start : start + length;
}

export function TextPad({
  value,
  onChange,
  label,
  hideLabel,
  placeholder,
  minRows = 2,
  footer,
  marks,
  variant = "page",
  className,
  ref: outerRef,
}: TextPadProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(outerRef, () => ref.current as HTMLTextAreaElement);
  const [editing, setEditing] = useState(false);
  const pieces = useMemo(
    () => (marks ? splitPieces(value, marks(value)) : null),
    [value, marks],
  );

  const field = (
    <Textarea
      ref={ref}
      variant="plain"
      aria-label={label}
      className={pieces ? undefined : s.lines}
      placeholder={placeholder}
      minRows={minRows}
      value={value}
      onChange={(event) =>
        onChange(event.currentTarget.value, event.currentTarget.selectionStart)
      }
      onFocus={() => setEditing(true)}
      onBlur={() => setEditing(false)}
    />
  );

  const edit = (start: number, end = start) => {
    const textarea = ref.current;
    if (!textarea) return;
    textarea.focus();
    textarea.setSelectionRange(start, end);
  };

  const startEditing = (event: MouseEvent) => {
    if (event.button !== 0 || !(event.target instanceof Element)) return;
    // Portal events also bubble through the mirror.
    if (
      !event.currentTarget.contains(event.target) ||
      event.target.closest("[data-control]")
    )
      return;
    event.preventDefault();
    edit(offsetAtPoint(event.clientX, event.clientY, value.length));
  };

  const Page = pieces ? "div" : "label";
  return (
    <div
      className={className ? `${s.pad} ${className}` : s.pad}
      data-variant={variant}
    >
      <Page className={s.page} data-text-pad="">
        {hideLabel ? null : <span className={s.label}>{label}</span>}
        {pieces ? (
          <div
            className={`${s.lines} ${s.stack}`}
            data-editing={editing || undefined}
          >
            <div
              className={s.mirror}
              onMouseDown={editing ? undefined : startEditing}
            >
              {pieces.map((piece) => {
                if (piece.type === "text")
                  return (
                    <span
                      aria-hidden
                      key={piece.start}
                      data-start={piece.start}
                      data-length={piece.text.length}
                    >
                      {piece.text}
                    </span>
                  );
                if (!editing && piece.mark.control) {
                  const { start, end, control } = piece.mark;
                  return (
                    <span
                      key={start}
                      data-control=""
                      data-start={start}
                      data-length={piece.text.length}
                    >
                      {control(() => edit(start, end))}
                    </span>
                  );
                }
                const shown = !editing && piece.mark.display !== undefined;
                const span = (
                  <span
                    key={piece.start}
                    aria-hidden
                    className={s.mark}
                    data-tone={piece.mark.tone}
                    data-start={piece.start}
                    data-length={piece.text.length}
                    data-display={shown ? "" : undefined}
                  >
                    {shown ? piece.mark.display : piece.text}
                  </span>
                );
                return !editing && piece.mark.tooltip ? (
                  <Tooltip key={piece.start} content={piece.mark.tooltip}>
                    {span}
                  </Tooltip>
                ) : (
                  span
                );
              })}
              {/* A trailing newline needs a line of its own, like in the textarea. */}
              {value.endsWith("\n") ? "​" : null}
            </div>
            {field}
          </div>
        ) : (
          field
        )}
      </Page>
      {footer}
    </div>
  );
}
