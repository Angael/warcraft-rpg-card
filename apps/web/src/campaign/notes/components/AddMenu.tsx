/**
 * Why: the GM's add control: "Nowa notatka" in one click, "Nowy folder" beside it, files of a kind behind the caret (the picker then shows only those).
 * Use in: the notes page. Keep out: making them (callers), which file types the API takes (packages/campaign).
 */
import { MenuItem, MenuLabel, SplitButton, Text } from "@/ui";
import {
  FileText,
  Film,
  FolderPlus,
  ImagePlus,
  NotebookText,
} from "lucide-react";
import s from "./AddMenu.module.css";

export type AddFileKind = "image" | "file" | "video";

/** What the file picker offers for each kind; the API checks the bytes anyway. */
export const ACCEPT: Record<AddFileKind, string> = {
  image: "image/*",
  file: "application/pdf,.pdf,.txt,.md",
  video: "video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov",
};

export function AddMenu({
  into,
  onAddNote,
  onAddFolder,
  onAddFiles,
}: {
  /** The folder new things go into; shown so the GM knows. */
  into?: string;
  onAddNote: () => void;
  onAddFolder: () => void;
  onAddFiles: (kind: AddFileKind) => void;
}) {
  return (
    <div className={s.add}>
      <SplitButton
        className={s.split}
        actions={[
          {
            label: "Nowa notatka",
            icon: <NotebookText size={16} />,
            onClick: onAddNote,
          },
          {
            label: "Nowy folder",
            icon: <FolderPlus size={16} />,
            iconOnly: true,
            onClick: onAddFolder,
          },
        ]}
        menuLabel="Dodaj plik"
        menu={
          <>
            {into ? <MenuLabel uppercase={false}>Do: {into}</MenuLabel> : null}
            <MenuItem
              leftSection={<ImagePlus size={16} />}
              onSelect={() => onAddFiles("image")}
            >
              Obrazek lub mapa
            </MenuItem>
            <MenuItem
              leftSection={<FileText size={16} />}
              onSelect={() => onAddFiles("file")}
            >
              PDF / plik
            </MenuItem>
            <MenuItem
              leftSection={<Film size={16} />}
              onSelect={() => onAddFiles("video")}
            >
              Film
            </MenuItem>
          </>
        }
      />
      {into ? (
        <Text size="xs" color="muted" truncate>
          Do folderu: {into}
        </Text>
      ) : null}
    </div>
  );
}
