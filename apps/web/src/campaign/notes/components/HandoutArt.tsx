/** Shared previews use the same picture coordinates and visible shapes as the full viewer. */
import type { CampaignNote } from "@wrpg/campaign";
import { DrawingLayer } from "../drawing/DrawingLayer";
import { noteFileUrl } from "../notesApi";
import s from "./ShownMaterials.module.css";
export function HandoutArt({
  campaignId,
  note,
}: { campaignId: string; note: CampaignNote }) {
  const { width, height } = note.file ?? {};
  return (
    <span className={s.art}>
      <img
        src={noteFileUrl(campaignId, note.id)}
        width={width}
        height={height}
        loading="lazy"
        alt=""
        draggable={false}
      />
      {width && height && note.drawing?.length ? (
        <DrawingLayer
          width={width}
          height={height}
          shapes={note.drawing}
          map={note.map}
        />
      ) : null}
    </span>
  );
}
