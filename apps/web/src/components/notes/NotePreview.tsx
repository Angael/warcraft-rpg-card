/** Shared inline excerpt for the sidebar and full character notes list. */
import { notePreview } from "@/lib/notes";
import classes from "./CharacterNotesPanel.module.css";
export function NotePreview({
  content,
  query,
  limit,
}: { content: string; query: string; limit: number }) {
  const { before, match, after } = notePreview(content, query, limit);
  if (!match) return <>{before || "Brak treści notatki."}</>;
  return (
    <>
      {before}
      <mark className={classes.match}>{match}</mark>
      {after}
    </>
  );
}
