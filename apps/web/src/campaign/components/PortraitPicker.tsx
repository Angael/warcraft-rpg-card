/** Choose from already public handouts on the GM's board, without uploading another copy. */
import { Button, Menu, MenuItem, MenuLabel } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { Image, ImageOff } from "lucide-react";
import { useState } from "react";
import { noteThumbUrl } from "../notes/notesApi";
import s from "./ParticipantRow.module.css";
export function PortraitPicker({
  campaignId,
  pictures,
  name,
  selected,
  onPick,
}: {
  campaignId: string;
  pictures: CampaignNote[];
  name: string;
  selected?: string;
  onPick: (id: string | null) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Menu
      opened={open}
      onChange={setOpen}
      width={280}
      trigger={
        <Button
          className={s.add}
          size="compact-sm"
          variant="subtle"
          tone="neutral"
          leftSection={<Image size={13} />}
          aria-label={`Portret: ${name}`}
        >
          Portret
        </Button>
      }
    >
      <MenuLabel>Obrazy pokazane wszystkim</MenuLabel>
      {selected ? (
        <MenuItem
          leftSection={<ImageOff size={16} />}
          onSelect={() => onPick(null)}
        >
          Usuń portret
        </MenuItem>
      ) : null}
      {open
        ? pictures.map((n) => (
            <MenuItem
              key={n.id}
              disabled={selected === n.id}
              leftSection={
                <img
                  width={32}
                  height={32}
                  loading="lazy"
                  src={noteThumbUrl(campaignId, n.id)}
                  style={{ objectFit: "cover" }}
                  alt=""
                />
              }
              onSelect={() => onPick(n.id)}
            >
              {n.title || "Obraz"}
            </MenuItem>
          ))
        : null}
    </Menu>
  );
}
