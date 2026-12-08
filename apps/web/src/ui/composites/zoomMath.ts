/**
 * Why: the geometry of looking at a picture: fitting it in a frame, zooming so that the point under the cursor
 * stays there, and never losing the picture outside the frame. Pure, so it can be tested without a browser.
 * Use in: useZoom. Keep out: events and React.
 */
export type Size = { width: number; height: number };
export type Point = { x: number; y: number };
/** `scale` is screen pixels per picture pixel; x and y move the picture's middle away from the frame's middle. */
export type ZoomView = Point & { scale: number };

/** The size of the picture on its side after a quarter turn. */
export const turned = ({ width, height }: Size, quarterTurns: number): Size =>
  quarterTurns % 2 ? { width: height, height: width } : { width, height };

/** The whole picture in the frame; a small one grows at most `maxUpscale` times before it turns to mush. */
export const fitScale = (frame: Size, picture: Size, maxUpscale: number) =>
  Math.min(
    frame.width / picture.width,
    frame.height / picture.height,
    maxUpscale,
  ) || 1;

/** A map of any size can be read pixel by pixel, and a small picture can still be brought closer. */
export const maxScale = (fit: number) => Math.max(4, fit * 4);

/** What a double click brings the picture to: real size, or twice as close when that is hardly a change. */
export const closeUpScale = (fit: number) =>
  Math.min(Math.max(1, fit * 2), maxScale(fit));

const clamp = (value: number, limit: number) =>
  // `+ 0` turns -0 into 0.
  Math.min(Math.max(value, -limit), limit) + 0;

/** The place the whole picture took always stays covered. That is exactly as far as zooming to a point of the picture
 * moves it, so the cursor never loses its point, and at the fitting scale the picture is back in the middle. */
export const keepInFrame = (
  view: ZoomView,
  fit: number,
  picture: Size,
): ZoomView => {
  const reach = Math.max(0, view.scale - fit) / 2;
  return {
    scale: view.scale,
    x: clamp(view.x, picture.width * reach),
    y: clamp(view.y, picture.height * reach),
  };
};

/** Zooms around `at`, a point measured from the frame's middle: what is under it stays under it. */
export const zoomAt = (view: ZoomView, scale: number, at: Point): ZoomView => ({
  scale,
  x: at.x - ((at.x - view.x) * scale) / view.scale,
  y: at.y - ((at.y - view.y) * scale) / view.scale,
});
