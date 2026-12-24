/**
 * Why: HTTP calls of the GM's notes and their files. Uploads use XMLHttpRequest, the only way to know how far one is.
 * Use in: notesStore; the URL helpers wherever a picture is shown. Keep out: state (notesStore).
 */
import type { CampaignNotes, NoteEdit } from "@wrpg/campaign";
import { CampaignApiError } from "../campaignApi";

const notesUrl = (campaignId: string) =>
  `/api/campaigns/${encodeURIComponent(campaignId)}/notes`;

export const noteFileUrl = (campaignId: string, noteId: string) =>
  `${notesUrl(campaignId)}/${noteId}/file`;
export const noteThumbUrl = (campaignId: string, noteId: string) =>
  `${notesUrl(campaignId)}/${noteId}/thumb`;

export interface NoteUpload {
  id: string;
  parentId: string | null;
  title: string;
  file: Blob;
  /** Pictures only. */
  picture?: { width: number; height: number; thumb: Blob | null };
}

/** Every call throws CampaignApiError on an error status and another error when the API is unreachable. */
export const notesApi = {
  get: async (campaignId: string): Promise<CampaignNotes> => {
    const response = await fetch(notesUrl(campaignId), {
      credentials: "include",
    });
    if (!response.ok) throw new CampaignApiError(response.status);
    return response.json() as Promise<CampaignNotes>;
  },
  /** Returns the version of the notes with this edit in them. */
  edit: async (campaignId: string, edit: NoteEdit): Promise<number> => {
    const body = JSON.stringify(edit);
    const response = await fetch(notesUrl(campaignId), {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body,
      // The last words typed before closing the page still arrive. Browsers allow this for 64 KB.
      keepalive: body.length < 20_000,
    });
    if (!response.ok) throw new CampaignApiError(response.status);
    return ((await response.json()) as { version: number }).version;
  },
  /** Returns the version of the notes with this file in them. */
  upload: (
    campaignId: string,
    upload: NoteUpload,
    onProgress: (share: number) => void,
  ): Promise<number> => {
    // A picture goes as a form with its size and small version; a PDF or a video as the bare file, which the API
    // writes to disk as it comes.
    let body: Blob | FormData = upload.file;
    let method = "PUT";
    const query = new URLSearchParams({ title: upload.title });
    if (upload.parentId) query.set("parentId", upload.parentId);
    let url = `${notesUrl(campaignId)}/files/${upload.id}?${query}`;
    if (upload.picture) {
      const form = new FormData();
      form.set("id", upload.id);
      form.set("title", upload.title);
      if (upload.parentId) form.set("parentId", upload.parentId);
      form.set("file", upload.file, "file");
      const { width, height, thumb } = upload.picture;
      form.set("width", String(width));
      form.set("height", String(height));
      if (thumb) form.set("thumb", thumb, "thumb");
      body = form;
      method = "POST";
      url = `${notesUrl(campaignId)}/files`;
    }
    return new Promise((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.open(method, url);
      request.withCredentials = true;
      request.upload.onprogress = ({ loaded, total }) =>
        onProgress(total ? loaded / total : 0);
      request.onload = () =>
        request.status < 300
          ? resolve(
              (JSON.parse(request.responseText) as { version: number }).version,
            )
          : reject(new CampaignApiError(request.status));
      request.onerror = () => reject(new TypeError("unreachable"));
      request.send(body);
    });
  },
};
