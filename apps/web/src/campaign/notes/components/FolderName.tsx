/** Inline draft for the materials tree. A name is committed only on submit. */
import { Group, IconButton, TextInput } from "@/ui";
import { MAX_NOTE_TITLE } from "@wrpg/campaign";
import { Check, Folder, X } from "lucide-react";
import { useState } from "react";
export function FolderName({
  onCreate,
  onCancel,
}: { onCreate: (name: string) => void; onCancel: () => void }) {
  const [value, setValue] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const name = value.trim();
        if (!name) return;
        onCreate(name);
      }}
    >
      <Group gap={4}>
        <TextInput
          style={{ flex: 1, minWidth: 0 }}
          autoFocus
          aria-label="Nazwa folderu"
          placeholder="Nazwa folderu"
          maxLength={MAX_NOTE_TITLE}
          leftSection={<Folder size={16} />}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") onCancel();
          }}
        />
        <IconButton
          type="submit"
          tooltip="Utwórz folder"
          disabled={!value.trim()}
        >
          <Check size={16} />
        </IconButton>
        <IconButton type="button" tooltip="Anuluj" onClick={() => onCancel()}>
          <X size={16} />
        </IconButton>
      </Group>
    </form>
  );
}
