/**
 * Why: during a fight the map must be one tap away, so battle mode keeps the last things the GM has shown as small pictures.
 * Use in: FightPanel. Keep out: the full list (party page).
 */
import { PlainButton, Tooltip } from "@/ui";
import type { CampaignView } from "@wrpg/campaign";
import { FileText, NotebookText } from "lucide-react";
import { useState } from "react";
import { noteThumbUrl } from "../notesApi";
import { useCampaignNotes } from "../notesStore";
import { HandoutViewer } from "./HandoutViewer";
import s from "./OwnHandouts.module.css";

const SHOWN = 6;

export function OwnHandouts({ view }: { view: CampaignView }) {
  const { notes } = useCampaignNotes(view);
  const [openId, setOpenId] = useState<string | null>(null);
  if (!notes || view.role !== "player") return null;
  return (
    <>
      {notes.length ? (
        <ul className={s.list} aria-label="Materiały od mistrza gry">
          {notes.slice(0, SHOWN).map((note) => {
            const title = note.title || "Bez tytułu";
            return (
              <li key={note.id}>
                <Tooltip label={title}>
                  <PlainButton
                    className={s.item}
                    aria-label={title}
                    onClick={() => setOpenId(note.id)}
                  >
                    {note.kind === "image" ? (
                      <img src={noteThumbUrl(view.id, note.id)} alt="" />
                    ) : note.kind === "file" ? (
                      <FileText size={20} />
                    ) : (
                      <NotebookText size={20} />
                    )}
                  </PlainButton>
                </Tooltip>
              </li>
            );
          })}
        </ul>
      ) : null}
      <HandoutViewer
        campaignId={view.id}
        notes={notes}
        openId={openId}
        onOpen={setOpenId}
      />
    </>
  );
}
