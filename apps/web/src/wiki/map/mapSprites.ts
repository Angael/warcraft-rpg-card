/**
 * Why: the little ink drawings of the map: trees, peaks, dunes and the signs of towns, ports and ruins. Each is drawn
 * once per size into a picture of its own, because stamping a picture is far cheaper than drawing its lines again.
 * Use in: mapPainter (what grows on the land) and MapEngine (signs of places).
 * Keep out: where they stand.
 */
import type { PlaceKind } from "./worldMapData";

export type Ink = Record<
  | "ink"
  | "paper"
  | "leaf"
  | "pine"
  | "palm"
  | "straw"
  | "sand"
  | "rock"
  | "snow"
  | "ash"
  | "ember"
  | "autumn"
  | "magic"
  | "roof"
  | "clay"
  | "fresh"
  | "slate"
  | "plum"
  | "umber"
  | "pumpkin"
  | "water",
  string
>;

type Pen = {
  c: OffscreenCanvasRenderingContext2D;
  ink: Ink;
  /** Lines through points, in hundredths of the drawing's height. */
  line: (points: number[], fill?: string, width?: number) => void;
  round: (x: number, y: number, r: number, fill?: string) => void;
  curve: (draw: () => void, fill?: string, width?: number) => void;
};
type Drawing = (pen: Pen) => void;

const pine: Drawing = ({ line, ink }) => {
  line([50, 100, 50, 84]);
  line([22, 86, 50, 50, 78, 86, 22, 86], ink.pine);
  line([28, 62, 50, 30, 72, 62, 28, 62], ink.pine);
  line([34, 38, 50, 6, 66, 38, 34, 38], ink.pine);
};
const reeds: Drawing = ({ line, curve, c }) => {
  line([30, 100, 26, 50]);
  line([48, 100, 50, 34], undefined, 6);
  line([66, 100, 74, 54]);
  curve(
    () => {
      c.moveTo(12, 100);
      c.quadraticCurveTo(50, 90, 90, 100);
    },
    undefined,
    4,
  );
};
const tuft: Drawing = ({ line }) => {
  line([30, 100, 22, 76], undefined, 5);
  line([48, 100, 50, 66], undefined, 5);
  line([66, 100, 76, 78], undefined, 5);
};
const cactus: Drawing = ({ line }) => {
  line([50, 100, 50, 30], undefined, 11);
  line([50, 74, 28, 70, 28, 48], undefined, 8);
  line([50, 64, 72, 60, 72, 40], undefined, 8);
};
const dune: Drawing = ({ curve, c, ink }) => {
  curve(() => {
    c.moveTo(0, 96);
    c.quadraticCurveTo(34, 52, 62, 66);
    c.quadraticCurveTo(52, 82, 70, 96);
  }, ink.sand);
  curve(
    () => {
      c.moveTo(62, 66);
      c.quadraticCurveTo(84, 78, 100, 96);
    },
    undefined,
    5,
  );
};
const hill: Drawing = ({ curve, line, c, ink }) => {
  curve(() => {
    c.moveTo(2, 98);
    c.quadraticCurveTo(30, 34, 54, 44);
    c.quadraticCurveTo(80, 48, 98, 98);
  }, ink.rock);
  line([66, 60, 60, 78], undefined, 4);
  line([78, 72, 73, 88], undefined, 4);
};
const mesa: Drawing = ({ line, ink }) => {
  line([10, 98, 24, 40, 74, 36, 90, 98], ink.sand);
  line([24, 40, 74, 36], undefined, 8);
  line([62, 50, 66, 92], undefined, 4);
  line([48, 54, 48, 78], undefined, 4);
};
/** What stands on the land beside mountains and trees (glyphs). */
const DRAWINGS = {
  reeds,
  tuft,
  cactus,
  dune,
  hill,
  mesa,
} satisfies Record<string, Drawing>;
export type DrawingName = keyof typeof DRAWINGS;

const house = ({ line, ink }: Pen, x: number, y: number, w: number) => {
  line(
    [x, y, x, y - w * 0.6, x + w, y - w * 0.6, x + w, y, x, y],
    ink.paper,
    5,
  );
  line(
    [
      x - w * 0.15,
      y - w * 0.55,
      x + w / 2,
      y - w * 1.2,
      x + w * 1.15,
      y - w * 0.55,
      x - w * 0.15,
      y - w * 0.55,
    ],
    ink.roof,
    5,
  );
};
const tower = (
  { line, ink }: Pen,
  x: number,
  top: number,
  w: number,
  roofed = true,
) => {
  line([x, 96, x, top, x + w, top, x + w, 96, x, 96], ink.paper, 5);
  if (roofed)
    line(
      [x - 4, top, x + w / 2, top - w * 1.25, x + w + 4, top, x - 4, top],
      ink.roof,
      5,
    );
  else
    line(
      [
        x - 3,
        top,
        x - 3,
        top - 12,
        x + w * 0.3,
        top - 12,
        x + w * 0.3,
        top - 4,
        x + w * 0.7,
        top - 4,
        x + w * 0.7,
        top - 12,
        x + w + 3,
        top - 12,
        x + w + 3,
        top,
      ],
      ink.paper,
      5,
    );
};
const SIGNS: Record<PlaceKind, Drawing> = {
  portal: ({ line, round, ink }) => {
    line(
      [7, 88, 17, 40, 82, 40, 93, 88, 76, 88, 70, 53, 30, 53, 24, 88, 7, 88],
      ink.straw,
      5,
    );
    round(50, 43, 30, ink.sand);
    round(50, 43, 19, ink.pine);
    for (const y of [74, 83, 92])
      line([99 - y * 0.8, y, 1 + y * 0.8, y], undefined, 4);
  },
  farm: (pen) => house(pen, 22, 86, 56),
  grove: (pen) => {
    pine(pen);
  },
  cemetery: ({ line, ink }) => {
    for (const [x, y] of [
      [22, 52],
      [76, 43],
      [49, 85],
    ] as const) {
      line([x, y - 34, x, y], undefined, 8);
      line([x - 12, y - 23, x + 12, y - 23], undefined, 8);
      line(
        [x - 16, y + 5, x - 8, y - 2, x + 10, y - 2, x + 16, y + 5],
        ink.straw,
        4,
      );
    }
  },
  capital: (pen) => {
    tower(pen, 38, 34, 24);
    pen.line([10, 96, 10, 62, 90, 62, 90, 96, 10, 96], pen.ink.paper, 5);
    tower(pen, 4, 52, 20);
    tower(pen, 76, 52, 20);
    pen.curve(() => {
      pen.c.moveTo(41, 96);
      pen.c.lineTo(41, 84);
      pen.c.arc(50, 84, 9, Math.PI, 0);
      pen.c.lineTo(59, 96);
    }, pen.ink.ink);
  },
  town: (pen) => {
    house(pen, 34, 66, 34);
    house(pen, 8, 94, 34);
    house(pen, 56, 94, 34);
  },
  village: (pen) => {
    house(pen, 44, 76, 32);
    house(pen, 14, 94, 36);
  },
  port: ({ c, line, curve, round, ink }) => {
    for (const [color, extra] of [
      [ink.paper, 11],
      [ink.ink, 0],
    ] as const) {
      c.strokeStyle = color;
      curve(
        () => {
          c.moveTo(50, 32);
          c.lineTo(50, 92);
          c.moveTo(30, 44);
          c.lineTo(70, 44);
          c.moveTo(14, 62);
          c.quadraticCurveTo(20, 92, 50, 92);
          c.quadraticCurveTo(80, 92, 86, 62);
        },
        undefined,
        10 + extra,
      );
    }
    line([4, 74, 14, 58, 28, 70], undefined, 7);
    line([96, 74, 86, 58, 72, 70], undefined, 7);
    round(50, 21, 11, ink.paper);
  },
  fort: (pen) => {
    pen.line([18, 96, 18, 58, 82, 58, 82, 96, 18, 96], pen.ink.paper, 5);
    tower(pen, 10, 42, 22, false);
    tower(pen, 68, 42, 22, false);
    pen.line([50, 58, 50, 18, 74, 27, 50, 36], pen.ink.roof, 5);
  },
  ruin: ({ line, ink }) => {
    line([6, 96, 94, 96, 94, 86, 6, 86, 6, 96], ink.paper, 5);
    line([16, 86, 16, 30, 32, 30, 32, 86], ink.paper, 5);
    line([44, 86, 44, 54, 52, 60, 60, 48, 60, 86], ink.paper, 5);
    line([72, 86, 72, 40, 80, 34, 88, 42, 88, 86], ink.paper, 5);
    line([10, 30, 38, 30], undefined, 9);
  },
  cave: ({ c, curve, ink }) => {
    curve(() => {
      c.moveTo(2, 96);
      c.quadraticCurveTo(18, 14, 52, 16);
      c.quadraticCurveTo(86, 20, 98, 96);
      c.closePath();
    }, ink.rock);
    curve(() => {
      c.moveTo(28, 96);
      c.lineTo(28, 72);
      c.arc(50, 72, 22, Math.PI, 0);
      c.lineTo(72, 96);
      c.closePath();
    }, ink.ink);
  },
  temple: ({ line, ink }) => {
    line([4, 96, 96, 96, 96, 84, 4, 84, 4, 96], ink.paper, 5);
    line([14, 84, 14, 46, 86, 46, 86, 84], ink.paper, 5);
    for (const x of [32, 50, 68]) line([x, 50, x, 82], undefined, 6);
    line([4, 46, 50, 14, 96, 46, 4, 46], ink.roof, 5);
  },
  tower: (pen) => {
    pen.line([32, 96, 36, 40, 64, 40, 68, 96, 32, 96], pen.ink.paper, 5);
    pen.line([26, 42, 50, 6, 74, 42, 26, 42], pen.ink.slate, 5);
  },
  mine: ({ line, ink }) => {
    line([4, 96, 20, 40, 52, 16, 84, 44, 96, 96, 4, 96], ink.rock, 5);
    line([32, 96, 32, 56, 68, 56, 68, 96], ink.ink, 5);
  },
  lake: ({ line }) => {
    for (const y of [40, 60, 80])
      line([10, y, 30, y - 10, 50, y, 70, y - 10, 90, y], undefined, 7);
  },
  district: (pen) => {
    house(pen, 8, 94, 40);
    house(pen, 50, 94, 40);
  },
  wonder: ({ line, ink }) => {
    line(
      [50, 4, 61, 38, 96, 50, 61, 62, 50, 96, 39, 62, 4, 50, 39, 38, 50, 4],
      ink.magic,
      6,
    );
  },
};

const cache = new Map<string, OffscreenCanvas>();

/** A drawing `size` pixels high, with a margin of a tenth of it on every side. */
function stamp(key: string, draw: Drawing, size: number, ink: Ink) {
  const id = `${key}@${size}`;
  let picture = cache.get(id);
  if (picture) return picture;
  const side = Math.ceil(size * 1.2);
  picture = new OffscreenCanvas(side, side);
  const c = picture.getContext("2d", { willReadFrequently: true })!;
  c.scale(size / 100, size / 100);
  c.translate(10, 10);
  c.lineJoin = c.lineCap = "round";
  c.strokeStyle = ink.ink;
  // Small drawings keep a line one can see.
  const thinnest = 90 / size;
  const curve: Pen["curve"] = (path, fill, width = 6) => {
    c.beginPath();
    path();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (!width) return;
    c.lineWidth = Math.max(width, thinnest);
    c.stroke();
  };
  draw({
    c,
    ink,
    curve,
    line: (points, fill, width) =>
      curve(
        () => {
          for (let i = 0; i < points.length; i += 2)
            c.lineTo(points[i]!, points[i + 1]!);
        },
        fill,
        width,
      ),
    round: (x, y, r, fill) => curve(() => c.arc(x, y, r, 0, 7), fill),
  });
  cache.set(id, picture);
  return picture;
}

export const drawingOf = (name: DrawingName, size: number, ink: Ink) =>
  stamp(name, DRAWINGS[name], size, ink);
export const signOf = (kind: PlaceKind, size: number, ink: Ink) =>
  stamp(`sign-${kind}`, SIGNS[kind], size, ink);
export const forgetStamps = () => cache.clear();
