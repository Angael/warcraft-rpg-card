/**
 * Why: a campaign's picture is only a background, so whatever the GM picks (a 12 MB phone photo, a HEIC) is redrawn
 * as a WebP no wider than a screen before it is sent; the API takes pictures up to MAX_COVER_BYTES only.
 * Use in: the campaign creation dialog (and anywhere the picture is changed). Keep out: sending (campaignApi).
 */
import { MAX_COVER_BYTES } from "@wrpg/campaign";

const MAX_SIDE = 1920;

/** The picture to send, or null when this browser cannot read the file as a picture. */
export async function prepareCover(file: Blob): Promise<Blob | null> {
  let picture: ImageBitmap;
  try {
    picture = await createImageBitmap(file);
  } catch {
    return null;
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.imageSmoothingQuality = "high";
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.85),
  );
  return blob && blob.size <= MAX_COVER_BYTES ? blob : null;
}
