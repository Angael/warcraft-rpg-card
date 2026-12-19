/**
 * Why: what the glowing canvases of a campaign share: the accent ramp read from the tokens, and one soft spark drawn
 * in it. So the GM's screen burns with the same embers as the XP award.
 * Use in: xpAwardScene and gmScreenScene. Keep out: any motion or timing (each scene has its own).
 */
export type Rgb = readonly [number, number, number];

export const TAU = Math.PI * 2;
export const rand = (min: number, max: number) =>
  min + Math.random() * (max - min);

/** The accent ramp, light to deep, as the tokens give it now (theme-aware). */
export const readPalette = (host: HTMLElement): Rgb[] => {
  const probe = document.createElement("span");
  host.append(probe);
  const pixel = document.createElement("canvas").getContext("2d", {
    willReadFrequently: true,
  });
  const colours = ["--accent-1", "--accent-3", "--accent-5", "--accent-7"].map(
    (name, index): Rgb => {
      probe.style.color = `var(${name})`;
      const css = getComputedStyle(probe).color;
      if (!pixel) return FALLBACK[index] as Rgb;
      pixel.clearRect(0, 0, 1, 1);
      pixel.fillStyle = css;
      pixel.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0] = pixel.getImageData(0, 0, 1, 1).data;
      return [r, g, b];
    },
  );
  probe.remove();
  return colours;
};
const FALLBACK: Rgb[] = [
  [255, 236, 210],
  [255, 190, 120],
  [245, 140, 50],
  [200, 95, 20],
];

export const rgba = ([r, g, b]: Rgb, a: number) => `rgba(${r},${g},${b},${a})`;

/** A soft round glow of one colour, drawn scaled for every particle (cheaper than shadows). */
export const glowSprite = (colour: Rgb) => {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, rgba([255, 255, 255], 1));
  gradient.addColorStop(0.18, rgba(colour, 0.95));
  gradient.addColorStop(0.45, rgba(colour, 0.28));
  gradient.addColorStop(1, rgba(colour, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
};
