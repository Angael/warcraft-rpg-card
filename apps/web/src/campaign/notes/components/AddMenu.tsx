/**
 * Why: the one "Dodaj" button of the GM's notes: a note, a folder, or a file of a kind (the picker then shows only those).
 * Use in: the notes page. Keep out: making them (callers), which file types the API takes (packages/campaign).
 */
import { Button, Menu, MenuDivider, MenuItem, MenuLabel } from "@/ui";
import {
  ChevronDown,
  FileText,
  Film,
  FolderPlus,
  ImagePlus,
  NotebookText,
  Plus,
} from "lucide-react";
import { useState } from "react";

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
  /** The folder or note new things go into; shown so the GM knows. */
  into?: string;
  onAddNote: () => void;
  onAddFolder: () => void;
  onAddFiles: (kind: AddFileKind) => void;
}) {
  const [opened, setOpened] = useState(false);
  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      width={220}
      trigger={
        <Button
          variant="light"
          leftSection={<Plus size={16} />}
          rightSection={<ChevronDown size={15} />}
        >
          Dodaj
        </Button>
      }
    >
      {into ? <MenuLabel uppercase={false}>Do: {into}</MenuLabel> : null}
      <MenuItem leftSection={<NotebookText size={16} />} onSelect={onAddNote}>
        Notatka
      </MenuItem>
      <MenuItem leftSection={<FolderPlus size={16} />} onSelect={onAddFolder}>
        Folder
      </MenuItem>
      <MenuDivider />
      <MenuItem
        leftSection={<ImagePlus size={16} />}
        onSelect={() => onAddFiles("image")}
      >
        Obrazek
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
    </Menu>
  );
}
