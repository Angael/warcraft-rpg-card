/**
 * Why: one icon per kind of thing in the GM's notes (folder, note, PDF, video), so the tree, the tiles and the cards agree.
 * Pictures show themselves and are not covered here. Use in: anything that lists notes.
 */
import { type CampaignNote, isVideoType } from "@wrpg/campaign";
import {
  FileText,
  Film,
  Folder,
  FolderOpen,
  type LucideProps,
  NotebookText,
} from "lucide-react";

/** "Film", "PDF", "Folder", "Notatka", "Obraz". */
export const kindLabel = ({ kind, file }: CampaignNote) =>
  kind === "folder"
    ? "Folder"
    : kind === "image"
      ? "Obraz"
      : kind === "file"
        ? isVideoType(file?.type)
          ? "Film"
          : "PDF"
        : "Notatka";

export function NoteKindIcon({
  note,
  isOpen,
  ...props
}: { note: CampaignNote; isOpen?: boolean } & LucideProps) {
  if (note.kind === "folder")
    return isOpen ? <FolderOpen {...props} /> : <Folder {...props} />;
  if (note.kind === "file")
    return isVideoType(note.file?.type) ? (
      <Film {...props} />
    ) : (
      <FileText {...props} />
    );
  return <NotebookText {...props} />;
}
