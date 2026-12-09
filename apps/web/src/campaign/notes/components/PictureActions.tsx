/**
 * Why: what can be done with a picture on the dark bar beside its zoom: copy it, take it as a file, and for the GM
 * copy a link to it and show it to the players or hide it.
 * Use in: the full-screen viewer (HandoutViewer) and the GM's picture in place (NotePane).
 */
import { ZoomButton } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { Check, Copy, Download, Eye, EyeOff, Link2, X } from "lucide-react";
import type { ReactNode } from "react";
import {
  canCopyPictures,
  copyNoteLink,
  copyPicture,
  downloadName,
  useDone,
} from "../noteActions";
import { noteFileUrl } from "../notesApi";

function ActionButton({
  label,
  doneLabel,
  icon,
  action,
}: {
  label: string;
  doneLabel: string;
  icon: ReactNode;
  action: () => Promise<unknown>;
}) {
  const { result, run } = useDone();
  return (
    <ZoomButton
      label={
        result === "done"
          ? doneLabel
          : result === "failed"
            ? "Nie udało się"
            : label
      }
      onClick={() => run(action)}
    >
      {result === "done" ? (
        <Check size={18} />
      ) : result === "failed" ? (
        <X size={18} />
      ) : (
        icon
      )}
    </ZoomButton>
  );
}

export function PictureActions({
  campaignId,
  note,
  onShare,
}: {
  campaignId: string;
  note: CampaignNote;
  /** GM only. */
  onShare?: (shared: boolean) => void;
}) {
  const isShared = note.sharedAt !== null;
  return (
    <>
      {canCopyPictures() ? (
        <ActionButton
          label="Kopiuj obraz"
          doneLabel="Skopiowano"
          icon={<Copy size={17} />}
          action={() => copyPicture(campaignId, note.id)}
        />
      ) : null}
      <ZoomButton
        label="Pobierz"
        onClick={() => {
          const link = document.createElement("a");
          link.href = noteFileUrl(campaignId, note.id);
          link.download = downloadName(note);
          link.click();
        }}
      >
        <Download size={17} />
      </ZoomButton>
      {onShare ? (
        <>
          <ActionButton
            label="Kopiuj link dla graczy"
            doneLabel="Skopiowano"
            icon={<Link2 size={18} />}
            action={() => copyNoteLink(campaignId, note.id)}
          />
          <ZoomButton
            label={isShared ? "Schowaj przed graczami" : "Pokaż graczom"}
            pressed={isShared}
            onClick={() => onShare(!isShared)}
          >
            {isShared ? <Eye size={18} /> : <EyeOff size={18} />}
          </ZoomButton>
        </>
      ) : null}
    </>
  );
}
