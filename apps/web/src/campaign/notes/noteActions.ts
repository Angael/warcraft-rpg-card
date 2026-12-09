/**
 * Why: what anyone can take from a picture or a note: the picture itself to the clipboard, a link, a file on disk.
 * `useDone` says for a moment that it worked, on the button that was pressed.
 * Use in: the notes pane and the viewers. Keep out: changing notes (notesStore).
 */
import type { CampaignNote } from "@wrpg/campaign";
import { useEffect, useState } from "react";
import { noteFileUrl } from "./notesApi";

const DONE_MS = 1_800;

/** Clipboards take PNG only, so the picture is redrawn. */
const pngOf = async (url: string): Promise<Blob> => {
  const picture = await createImageBitmap(await (await fetch(url)).blob());
  const canvas = document.createElement("canvas");
  canvas.width = picture.width;
  canvas.height = picture.height;
  canvas.getContext("2d")?.drawImage(picture, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("not drawn"))),
      "image/png",
    ),
  );
};

export const canCopyPictures = () =>
  typeof ClipboardItem !== "undefined" && Boolean(navigator.clipboard?.write);

export const copyPicture = (campaignId: string, noteId: string) =>
  navigator.clipboard.write([
    // A promise, not its result: Safari forgets the click while waiting.
    new ClipboardItem({ "image/png": pngOf(noteFileUrl(campaignId, noteId)) }),
  ]);

/** The GM's materials page (no note open). */
export const materialsPath = (campaignId: string) =>
  `/campaigns/${campaignId}/materials`;

export const notePath = (campaignId: string, noteId: string) =>
  `/campaigns/${campaignId}/materials/${noteId}`;

export const copyNoteLink = (campaignId: string, noteId: string) =>
  navigator.clipboard.writeText(
    `${location.origin}${notePath(campaignId, noteId)}`,
  );

export const downloadName = ({ title, file }: CampaignNote) => {
  const extension = file?.type
    .split("/")[1]
    ?.replace("jpeg", "jpg")
    .replace("quicktime", "mov");
  return `${title.replace(/[\\/:*?"<>|]/g, " ").trim() || "plik"}.${extension}`;
};

export function useDone() {
  const [result, setResult] = useState<"done" | "failed" | null>(null);
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), DONE_MS);
    return () => clearTimeout(timer);
  }, [result]);
  return {
    result,
    run: (action: () => Promise<unknown>) =>
      void action().then(
        () => setResult("done"),
        () => setResult("failed"),
      ),
  };
}
