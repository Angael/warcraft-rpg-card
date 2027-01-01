/**
 * Why: when the GM shows something, every player gets it where they are, on the sheet or in the handbook: a card with the
 * picture or the first lines that leads to the Kampania page with it open (the viewer is there, among everything else shown). Things
 * shown while the player was away wait for them the same way.
 * Use in: App, for a player with a campaign; `NewHandoutCard` is the card alone.
 * Keep out: the list of everything shown and the viewer (Kampania page, CampaignPage).
 */
import { useCampaign } from "@/campaign/campaignStore";
import { PlainButton } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { notePath } from "../noteActions";
import { useCampaignNotes } from "../notesStore";
import { HandoutArt } from "./HandoutArt";
import s from "./NewHandout.module.css";
import { NoteKindIcon } from "./NoteKindIcon";
import { NoteText } from "./NoteText";

const storageKey = (campaignId: string) => `wrpg-handouts-seen:${campaignId}`;
/** Null = this browser has never shown this campaign. */
const readSeen = (campaignId: string) => {
  try {
    return localStorage.getItem(storageKey(campaignId));
  } catch {
    return null;
  }
};

export function NewHandoutCard({
  campaignId,
  gmName,
  note,
  moreCount,
  onOpen,
  onDismiss,
}: {
  campaignId: string;
  gmName: string;
  note: CampaignNote;
  /** Other new things besides this one. */
  moreCount: number;
  onOpen: () => void;
  onDismiss: () => void;
}) {
  const title = note.title || "Bez tytułu";
  return (
    <output className={s.card} key={`${note.id}${note.sharedAt}`}>
      <PlainButton className={s.open} onClick={onOpen}>
        <span className={s.words}>
          <span>{gmName} pokazuje</span>
          <strong>{title}</strong>
          {moreCount ? <span>i jeszcze {moreCount}</span> : null}
        </span>
        {note.kind === "note" ? (
          note.text ? (
            <NoteText className={s.excerpt} text={note.text} excerpt />
          ) : null
        ) : (
          <span className={s.face} data-kind={note.kind}>
            {note.kind === "image" ? (
              <HandoutArt campaignId={campaignId} note={note} />
            ) : (
              <NoteKindIcon note={note} size={36} />
            )}
          </span>
        )}
      </PlainButton>
      <PlainButton className={s.close} aria-label="Zamknij" onClick={onDismiss}>
        <X size={18} />
      </PlainButton>
    </output>
  );
}

export function NewHandout({ campaignId }: { campaignId: string }) {
  const view = useCampaign(campaignId)?.view ?? null;
  const { notes } = useCampaignNotes(view);
  const [seen, setSeen] = useState(() => readSeen(campaignId));
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const newest = notes && (notes[0]?.sharedAt ?? "");

  const markSeen = (at: string) => {
    setSeen(at);
    try {
      localStorage.setItem(storageKey(campaignId), at);
    } catch {
      // Then the card comes back after a reload.
    }
  };
  // Somebody who has just joined is not flooded with the whole past.
  // biome-ignore lint/correctness/useExhaustiveDependencies: once, when the first list arrives
  useEffect(() => {
    if (seen === null && newest !== null) markSeen(newest);
  }, [seen, newest]);

  if (!view || view.role !== "player" || !notes || seen === null) return null;
  const fresh = notes.filter(({ sharedAt }) => (sharedAt ?? "") > seen);
  const [first] = fresh;
  if (!first) return null;
  return (
    <NewHandoutCard
      campaignId={campaignId}
      gmName={view.gmName}
      note={first}
      moreCount={fresh.length - 1}
      onOpen={() => {
        markSeen(newest ?? "");
        // Already on the Kampania page: the open thing replaces the address there, as paging does.
        navigate(notePath(campaignId, first.id), {
          replace: pathname.startsWith(`/campaigns/${campaignId}/materials/`),
        });
      }}
      onDismiss={() => markSeen(newest ?? "")}
    />
  );
}
