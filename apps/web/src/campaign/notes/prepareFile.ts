/**
 * Why: turns whatever the GM drops, pastes or picks into something the API takes: a text becomes a note, a picture
 * gets its size and a small version, a PDF or a video goes as it is, and a picture that is too big or in a format the API does not store (a phone's HEIC, a BMP)
 * is redrawn as WebP when this browser can read it.
 * Use in: notesStore. Keep out: sending (notesApi).
 */
import {
  FILE_HEAD_BYTES,
  IMAGE_TYPES,
  MAX_FILE_BYTES,
  MAX_NOTE_TEXT,
  MAX_NOTE_TITLE,
  fileTypeOf,
  isVideoType,
  maxBytesOf,
} from "@wrpg/campaign";

const THUMB_SIDE = 480;
/** The longest side WebP can have. */
const MAX_WEBP_SIDE = 16_383;

export type PreparedFile =
  | { kind: "text"; text: string }
  | {
      kind: "file";
      file: Blob;
      picture?: { width: number; height: number; thumb: Blob | null };
    }
  /** Why not, for the GM. */
  | { kind: "refused"; reason: string };

const tooBig = (max: number) =>
  `Plik jest większy niż ${max / 1024 / 1024} MB.`;
const TOO_BIG = tooBig(MAX_FILE_BYTES);

/** "mapa_portu-v2.png" reads as "mapa portu v2"; a pasted picture has no name worth keeping. */
export const titleFromFileName = (name: string): string => {
  const bare = name
    .replace(/\.[^.]{1,5}$/, "")
    .replace(/[_\s]+/g, " ")
    .trim();
  return /^(image|obraz|screenshot)?$/i.test(bare)
    ? "Wklejony obraz"
    : bare.slice(0, MAX_NOTE_TITLE);
};

const draw = (
  picture: ImageBitmap,
  maxSide: number,
  quality: number,
): Promise<Blob | null> => {
  const scale = Math.min(1, maxSide / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  const context = canvas.getContext("2d");
  if (!context) return Promise.resolve(null);
  context.imageSmoothingQuality = "high";
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  // A browser that cannot write WebP gives a PNG instead.
  return new Promise((resolve) =>
    canvas.toBlob(resolve, "image/webp", quality),
  );
};

export const prepareFile = async (file: File): Promise<PreparedFile> => {
  if (/\.(txt|md|markdown)$/i.test(file.name) || file.type === "text/plain") {
    const text = await file.text();
    return text.length > MAX_NOTE_TEXT
      ? { kind: "refused", reason: "Ten tekst jest za długi na jedną notatkę." }
      : { kind: "text", text };
  }
  const type = fileTypeOf(
    new Uint8Array(await file.slice(0, FILE_HEAD_BYTES).arrayBuffer()),
  );
  if (type === "application/pdf" || isVideoType(type ?? undefined))
    return type && file.size > maxBytesOf(type)
      ? { kind: "refused", reason: tooBig(maxBytesOf(type)) }
      : { kind: "file", file };

  const picture = await createImageBitmap(file).catch(() => null);
  if (!picture)
    return {
      kind: "refused",
      reason: "Można dodać obrazy, filmy (MP4, WebM), pliki PDF i tekst.",
    };
  try {
    const thumb = await draw(picture, THUMB_SIDE, 0.8);
    const isStored = (IMAGE_TYPES as readonly (string | null)[]).includes(type);
    if (isStored && file.size <= MAX_FILE_BYTES)
      return {
        kind: "file",
        file,
        picture: { width: picture.width, height: picture.height, thumb },
      };
    const redrawn = await draw(picture, MAX_WEBP_SIDE, 0.9);
    if (!redrawn || redrawn.size > MAX_FILE_BYTES)
      return { kind: "refused", reason: TOO_BIG };
    const scale = Math.min(
      1,
      MAX_WEBP_SIDE / Math.max(picture.width, picture.height),
    );
    return {
      kind: "file",
      file: redrawn,
      picture: {
        width: Math.max(1, Math.round(picture.width * scale)),
        height: Math.max(1, Math.round(picture.height * scale)),
        thumb,
      },
    };
  } finally {
    picture.close();
  }
};
