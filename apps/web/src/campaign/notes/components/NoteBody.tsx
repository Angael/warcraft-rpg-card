/**
 * Why: a note's text the way Obsidian has it: read rendered, written as raw Markdown. A click (not on a link) or focus by
 * Tab opens the raw text in place; leaving it shows the result again. An empty text is always the field, with its hint.
 * In the raw text `[[` offers handbook entries (WikiLinkPicker).
 * Use in: NotePane (a note's content, a picture's or a file's caption). Keep out: saving (callers pass `onChange`) and
 * rendering rules (NoteText).
 */
import { Textarea, cx } from "@/ui";
import { MAX_NOTE_TEXT } from "@wrpg/campaign";
import { useState } from "react";
import s from "./NoteBody.module.css";
import { NoteText } from "./NoteText";
import { useWikiLinkPicker } from "./WikiLinkPicker";

export function NoteBody({
  text,
  label,
  placeholder,
  minRows,
  className,
  onChange,
}: {
  text: string;
  /** Accessible name of the field and of the read view. */
  label: string;
  placeholder: string;
  minRows: number;
  className?: string;
  onChange: (text: string) => void;
}) {
  const [isEditing, setEditing] = useState(false);
  const picker = useWikiLinkPicker(text, onChange);
  if (isEditing || !text.trim())
    return (
      <div className={cx(s.edit, className)}>
        <Textarea
          {...picker.field}
          variant="plain"
          aria-label={label}
          placeholder={placeholder}
          // biome-ignore lint/a11y/noAutofocus: the GM has just clicked or tabbed into the text
          autoFocus={isEditing}
          minRows={minRows}
          maxLength={MAX_NOTE_TEXT}
          value={text}
          data-note-body=""
          onFocus={() => setEditing(true)}
          onBlur={() => {
            setEditing(false);
            picker.close();
          }}
        />
        {picker.list}
      </div>
    );
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: focus opens the raw text; it holds links, so it is no button
    <div
      className={s.read}
      aria-label={label}
      data-note-body=""
      onFocus={(event) => {
        if (event.target === event.currentTarget) setEditing(true);
      }}
      // Focus already opens it; Enter too, for a link that kept the focus.
      onKeyDown={(event) => {
        if (event.key === "Enter" && event.target === event.currentTarget)
          setEditing(true);
      }}
      onClick={(event) => {
        if (!(event.target as Element).closest("a")) setEditing(true);
      }}
    >
      <NoteText text={text} className={className} />
    </div>
  );
}
