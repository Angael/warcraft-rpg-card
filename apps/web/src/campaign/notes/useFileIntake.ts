/**
 * Why: on the GM's notes the whole window takes files: dropped anywhere, or pasted with Ctrl+V (a screenshot, a picture
 * copied from a website, a text). A file dropped on a row of the tree or on a note goes into that note. A folder comes
 * with everything in it.
 * Use in: the notes page. Keep out: what happens with the files (notesStore).
 */
import { useEffect, useRef, useState } from "react";
import { type DroppedItem, readDropped } from "./droppedItems";

const noteUnder = (target: EventTarget | null) =>
  (target instanceof Element &&
    target.closest<HTMLElement>("[data-note-id]")?.dataset.noteId) ||
  null;

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  target.closest("input, textarea, [contenteditable]") !== null;

export function useFileIntake(handlers: {
  /** `overId`: the note under the pointer. `items` rejects when something cannot be read. */
  onFiles: (
    items: Promise<DroppedItem[]>,
    overId: string | null,
    how: "drop" | "paste",
  ) => void;
  /** Text pasted outside of any field. */
  onText: (text: string) => void;
}): { isOver: boolean; overId: string | null } {
  const latest = useRef(handlers);
  latest.current = handlers;
  const [over, setOver] = useState<{ id: string | null } | null>(null);

  useEffect(() => {
    const hasFiles = (event: DragEvent) =>
      event.dataTransfer?.types.includes("Files") ?? false;
    const onDragOver = (event: DragEvent) => {
      if (!hasFiles(event) || !event.dataTransfer) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
      const id = noteUnder(event.target);
      setOver((current) => (current && current.id === id ? current : { id }));
    };
    const onDragLeave = (event: DragEvent) => {
      // Null = out of the window; otherwise only from one element to the next.
      if (!event.relatedTarget) setOver(null);
    };
    const onDrop = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      setOver(null);
      if (event.dataTransfer?.files.length)
        latest.current.onFiles(
          readDropped(event.dataTransfer),
          noteUnder(event.target),
          "drop",
        );
    };
    const onPaste = (event: ClipboardEvent) => {
      const data = event.clipboardData;
      if (!data) return;
      const hasFiles = data.files.length > 0;
      const text = data.getData("text/plain").trim();
      // Office programs put a picture of the text beside the text itself.
      if (isTyping(event.target) && (text || !hasFiles)) return;
      if (document.querySelector("[role=dialog]")) return;
      if (hasFiles) latest.current.onFiles(readDropped(data), null, "paste");
      else if (text) latest.current.onText(text);
      else return;
      event.preventDefault();
    };
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
      window.removeEventListener("paste", onPaste);
    };
  }, []);

  return { isOver: over !== null, overId: over?.id ?? null };
}
