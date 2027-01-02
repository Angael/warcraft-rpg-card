/**
 * Why: the signs of a surveyed region, each a small ink drawing that stands on its foot at (0, 0). Sizes are in map
 * units; a house is about one and a half wide. Any region may use any of them: name it in the survey's `marks`.
 * Use in: surveyPainter. Keep out: where they stand (surveys) and things counted in hundreds (glyphs, cityPainter).
 */
import type { Ink } from "./mapSprites";
import type { Mark } from "./survey";

type Pen = OffscreenCanvasRenderingContext2D;

/** Filled and outlined. */
function shape(c: Pen, fill: string, path: string) {
  const line = new Path2D(path);
  c.fillStyle = fill;
  c.fill(line);
  c.stroke(line);
}
/** The side away from the light. */
function shade(c: Pen, ink: Ink, path: string, strength = 0.24) {
  c.globalAlpha = strength;
  c.fillStyle = ink.ink;
  c.fill(new Path2D(path));
  c.globalAlpha = 1;
}
function dark(c: Pen, ink: Ink, path: string) {
  c.fillStyle = ink.ink;
  c.fill(new Path2D(path));
}
function cross(c: Pen, ink: Ink, x: number, y: number) {
  c.fillStyle = ink.ink;
  c.fillRect(x - 0.05, y - 0.5, 0.1, 0.5);
  c.fillRect(x - 0.17, y - 0.38, 0.34, 0.1);
}
function pennant(c: Pen, ink: Ink, x: number, y: number) {
  c.stroke(new Path2D(`M${x} ${y}V${y - 0.55}`));
  shape(c, ink.slate, `M${x} ${y - 0.55}l.5 .14l-.5 .14Z`);
}
/** A round tower with a pointed roof, or a crown of merlons. */
function tower(
  c: Pen,
  ink: Ink,
  x: number,
  half: number,
  tall: number,
  roof: number,
) {
  c.save();
  c.translate(x, 0);
  const w = half;
  shape(c, ink.paper, `M${-w} 0V${-tall}H${w}V0Z`);
  shade(c, ink, `M${w * 0.15} 0V${-tall}H${w}V0Z`);
  const e = w * 1.28;
  if (roof)
    shape(c, ink.slate, `M${-e} ${-tall}L0 ${-tall - roof}L${e} ${-tall}Z`);
  else {
    const step = (e * 2) / 5;
    let top = `M${-e} ${-tall + 0.12}V${-tall - 0.34}`;
    for (let i = 0; i < 5; i++)
      top += `h${step}${i < 4 ? `v${i % 2 ? -0.2 : 0.2}` : ""}`;
    shape(c, ink.paper, `${top}V${-tall + 0.12}Z`);
  }
  if (roof) shade(c, ink, `M0 ${-tall - roof}L${e} ${-tall}H${w * 0.15}Z`);
  c.restore();
}

export function house(
  c: Pen,
  ink: Ink,
  width: number,
  wall: number,
  cover = ink.clay,
) {
  const half = width / 2;
  c.fillStyle = ink.straw;
  c.fillRect(-half * 0.78, -wall, width * 0.78, wall);
  c.globalAlpha = 0.25;
  c.fillStyle = ink.ink;
  c.fillRect(0.05, -wall, half * 0.72, wall);
  c.globalAlpha = 1;
  c.strokeRect(-half * 0.78, -wall, width * 0.78, wall);
  c.fillRect(-0.16, -wall * 0.72, 0.32, wall * 0.72);
  const roof = new Path2D();
  roof.moveTo(-half * 1.12, -wall * 0.88);
  roof.quadraticCurveTo(-half * 0.4, -wall - 0.2, 0, -wall - 0.72);
  roof.quadraticCurveTo(half * 0.4, -wall - 0.2, half * 1.12, -wall * 0.88);
  roof.closePath();
  c.fillStyle = cover;
  c.fill(roof);
  c.stroke(roof);
}

/** Steps of a troll pyramid, widest first: half widths and heights, with a lit front and a stair up the middle. */
function steps(
  c: Pen,
  ink: Ink,
  tiers: readonly (readonly [half: number, tall: number])[],
  stair: number,
) {
  let foot = 0;
  for (const [half, tall] of tiers) {
    const top = foot - tall;
    const inset = half * 0.07 + 0.06;
    shape(
      c,
      ink.straw,
      `M${-half} ${foot}L${-half + inset} ${top}H${half - inset}L${half} ${foot}Z`,
    );
    shade(
      c,
      ink,
      `M${half * 0.42} ${foot}V${top}H${half - inset}L${half} ${foot}Z`,
    );
    // A cornice, and the joints of large blocks under it.
    c.save();
    c.globalAlpha = 0.45;
    c.lineWidth = 0.05;
    let joints = `M${-half + inset} ${top + 0.16}H${half - inset}`;
    for (let x = -half + 0.5; x < half - 0.3; x += 0.62)
      joints += `M${x} ${top + 0.16}V${foot - tall * 0.3}`;
    c.stroke(new Path2D(joints));
    c.restore();
    foot = top;
  }
  shape(
    c,
    ink.paper,
    `M${-stair} .1L${-stair * 0.62} ${foot}H${stair * 0.62}L${stair} .1Z`,
  );
  c.save();
  c.globalAlpha = 0.6;
  c.lineWidth = 0.05;
  let treads = "";
  for (let y = -0.1; y > foot; y -= 0.22) {
    const half = stair * (1 - (0.38 * y) / foot);
    treads += `M${-half} ${y}H${half}`;
  }
  c.stroke(new Path2D(treads));
  c.restore();
  return foot;
}

export const MARKS: Record<Mark, (c: Pen, ink: Ink) => void> = {
  house: (c, ink) => house(c, ink, 1.35, 0.62),
  chapel: (c, ink) => {
    house(c, ink, 1.75, 0.9);
    c.fillStyle = ink.ink;
    c.fillRect(-0.26, -2.05, 0.52, 0.75);
    dark(c, ink, "M-.38-1.98L0-2.6L.38-1.98Z");
    cross(c, ink, 0, -2.55);
  },
  tower: (c, ink) => {
    c.fillStyle = ink.straw;
    const body = new Path2D(
      "M-.55 0L-.48-1.9L-.72-1.9L-.72-2.6L-.42-2.6L-.42-2.3L-.16-2.3L-.16-2.6L.16-2.6L.16-2.3L.42-2.3L.42-2.6L.72-2.6L.72-1.9L.48-1.9L.55 0Z",
    );
    c.fill(body);
    c.globalAlpha = 0.28;
    c.fillStyle = ink.ink;
    c.fillRect(0.08, -1.95, 0.42, 1.95);
    c.globalAlpha = 1;
    c.stroke(body);
    c.fillRect(-0.15, -0.6, 0.3, 0.6);
    c.fillRect(-0.09, -1.6, 0.18, 0.4);
  },
  portal: (c, ink) => {
    c.fillStyle = ink.straw;
    for (const side of [-1, 1]) {
      c.fillRect(side * 1.75 - 0.28, -1.5, 0.56, 1.5);
      c.strokeRect(side * 1.75 - 0.28, -1.5, 0.56, 1.5);
      c.fillStyle = ink.ink;
      c.fillRect(side * 1.75 - 0.42, -1.72, 0.84, 0.24);
      c.fillStyle = ink.straw;
    }
    const steps = new Path2D("M-1.3.25L-.75-.95L.75-.95L1.3.25Z");
    c.fill(steps);
    c.stroke(steps);
    for (const y of [-0.62, -0.32, -0.03]) {
      const half = 0.75 + ((y + 0.95) / 1.2) * 0.55;
      c.beginPath();
      c.moveTo(-half, y);
      c.lineTo(half, y);
      c.stroke();
    }
    c.beginPath();
    c.arc(0, -1.75, 1.02, 0, 7);
    c.fillStyle = ink.straw;
    c.fill();
    c.stroke();
    c.beginPath();
    c.arc(0, -1.75, 0.66, 0, 7);
    c.fillStyle = ink.leaf;
    c.fill();
    c.stroke();
  },
  cave: (c, ink) => {
    shape(c, ink.rock, "M-1.3.1Q-1.15-.9-.7-1.15Q-.2-1.75.35-1.4Q1-1.1 1.3.1Z");
    dark(c, ink, "M-.5.1Q-.55-.9 0-.95Q.55-.9.5.1Z");
    c.globalAlpha = 0.6;
    c.stroke(
      new Path2D("M-.75-.1Q-.85-.9-.45-1.2M.75-.1Q.85-.8.5-1.15M.95 0L.85-.5"),
    );
    c.globalAlpha = 1;
  },
  /** A cave shored up with timber, and the rails out of it. */
  mine: (c, ink) => {
    shape(
      c,
      ink.rock,
      "M-1.55.1Q-1.4-.95-.85-1.25Q-.3-1.95.4-1.6Q1.2-1.25 1.55.1Z",
    );
    shade(c, ink, "M.55.1V-1.5Q1.2-1.2 1.55.1Z");
    dark(c, ink, "M-.56.1V-.95H.56V.1Z");
    shape(c, ink.straw, "M-.74.1V-1H-.5V.1ZM.5.1V-1H.74V.1Z");
    shape(c, ink.straw, "M-.92-.95V-1.22H.92V-.95Z");
    c.save();
    c.lineWidth = 0.07;
    c.stroke(new Path2D("M-.2.05L-.42.85M.2.05L.42.85M-.32.3H.32M-.42.58H.42"));
    c.restore();
  },
  tent: (c, ink) => {
    shape(c, ink.straw, "M-.75 0L0-1.15L.75 0Z");
    dark(c, ink, "M-.22 0L0-.75L.22 0Z");
    c.stroke(new Path2D("M0-1.15L-.14-1.38M0-1.15L.14-1.38"));
  },
  cross: (c, ink) => {
    c.fillStyle = ink.ink;
    c.fillRect(-0.09, -1.15, 0.18, 1.15);
    c.fillRect(-0.36, -0.86, 0.72, 0.17);
    c.fillRect(-0.26, -0.1, 0.52, 0.14);
  },
  stone: (c, ink) => {
    shape(c, ink.straw, "M-.32 0L-.32-.55Q-.3-.88 0-.88Q.3-.88.32-.55L.32 0Z");
    c.fillStyle = ink.ink;
    c.fillRect(-0.045, -0.68, 0.09, 0.42);
    c.fillRect(-0.15, -0.58, 0.3, 0.08);
  },
  menhir: (c, ink) => {
    shape(c, ink.ash, "M-.34.05L-.3-.7Q-.2-1.15.06-1.05Q.34-.9.36.05Z");
    shade(c, ink, "M.08.05L.1-1.02Q.34-.9.36.05Z", 0.3);
  },
  abbey: (c, ink) => {
    // The nave, side on, with buttresses between its windows
    shape(c, ink.paper, "M-.5 0V-1.15H2.1V0Z");
    shape(c, ink.slate, "M-.6-1.1L-.25-1.95H1.85L2.25-1.1Z");
    for (const x of [0.25, 0.85, 1.45])
      dark(c, ink, `M${x} -.25V-.7Q${x + 0.14}-.95 ${x + 0.28}-.7V-.25Z`);
    shape(c, ink.paper, "M1.9 0V-.75H2.55V0Z");
    shape(c, ink.slate, "M1.8-.72L2.2-1.2L2.66-.72Z");
    // The bell tower
    shape(c, ink.paper, "M-1.5 0V-2.25H-.45V0Z");
    shade(c, ink, "M-.9 0V-2.25H-.45V0Z");
    shape(c, ink.slate, "M-1.68-2.2L-.97-3.75L-.27-2.2Z");
    shade(c, ink, "M-.97-3.75L-.27-2.2H-.9Z");
    dark(c, ink, "M-1.2 0V-.45Q-.97-.75-.75-.45V0Z");
    dark(c, ink, "M-1.14-1.3V-1.75Q-.97-1.98-.81-1.75V-1.3Z");
    cross(c, ink, -0.97, -3.68);
  },
  cathedral: (c, ink) => {
    shape(c, ink.paper, "M-.9 0V-1.9L0-2.75L.9-1.9V0Z");
    shape(c, ink.slate, "M-1.02-1.8L0-2.95L1.02-1.8L.9-1.66L0-2.62L-.9-1.66Z");
    shade(c, ink, "M.12 0V-2.45L.9-1.75V0Z", 0.14);
    tower(c, ink, -1.12, 0.38, 2.5, 1.45);
    tower(c, ink, 1.12, 0.38, 2.5, 1.45);
    c.beginPath();
    c.arc(0, -1.62, 0.34, 0, 7);
    c.fillStyle = ink.slate;
    c.fill();
    c.stroke();
    dark(c, ink, "M-.32 0V-.62Q0-1.15.32-.62V0Z");
    for (const x of [-1.12, 1.12])
      dark(c, ink, `M${x - 0.1}-1.3V-1.8H${x + 0.1}V-1.3Z`);
    cross(c, ink, 0, -2.9);
  },
  /** A wizard's tower: slim, leaning outward under its roof. */
  spire: (c, ink) => {
    shape(c, ink.paper, "M-.62 0L-.4-2L-.66-2.3V-2.75H.66V-2.3L.4-2L.62 0Z");
    shade(c, ink, "M.1 0L.1-2.75H.66V-2.3L.4-2L.62 0Z");
    shape(c, ink.slate, "M-.86-2.7Q-.25-3.1 0-4.15Q.25-3.1.86-2.7Z");
    shade(c, ink, "M0-4.15Q.25-3.1.86-2.7H.1Z");
    dark(c, ink, "M-.2 0V-.5Q0-.78.2-.5V0Z");
    c.fillStyle = ink.ink;
    c.fillRect(-0.09, -1.6, 0.18, 0.4);
    c.fillRect(-0.38, -2.58, 0.16, 0.2);
    c.fillRect(-0.06, -2.58, 0.16, 0.2);
  },
  garrison: (c, ink) => {
    shape(
      c,
      ink.paper,
      "M-1.1 0V-1.15H-.8V-.95H-.45V-1.15H-.1V-.95H.1V-1.15H.45V-.95H.8V-1.15H1.1V0Z",
    );
    shade(c, ink, "M-1.1 0V-.5H1.1V0Z", 0.12);
    dark(c, ink, "M-.34 0V-.45Q0-.92.34-.45V0Z");
    tower(c, ink, -1.35, 0.46, 1.6, 0);
    tower(c, ink, 1.35, 0.46, 1.6, 0);
    dark(c, ink, "M-1.43-.8V-1.2H-1.27V-.8ZM1.19-.8V-1.2H1.35V-.8Z");
    pennant(c, ink, -1.35, -1.9);
    pennant(c, ink, 1.35, -1.9);
  },
  gate: (c, ink) => {
    shape(c, ink.paper, "M-.8 0V-1.35H.8V0Z");
    shade(c, ink, "M-.8 0V-.4H.8V0Z", 0.1);
    dark(c, ink, "M-.42.05V-.62Q0-1.2.42-.62V.05Z");
    shape(c, ink.slate, "M-.92-1.3L-.6-1.75H.6L.92-1.3Z");
    tower(c, ink, -1, 0.42, 1.75, 0.95);
    tower(c, ink, 1, 0.42, 1.75, 0.95);
  },
  /** The seat of a city: a great hall between towers, seen over every roof. */
  keep: (c, ink) => {
    for (const [x, tall] of [
      [-1.15, 3.5],
      [1.15, 3.5],
      [0, 4.5],
    ] as const)
      tower(c, ink, x, 0.52, tall, 1.5);
    shape(
      c,
      ink.paper,
      "M-1.9 0V-1.9H-1.6V-1.65H-1.2V-1.9H-.8V-1.65H-.4V-1.9H.4V-1.65H.8V-1.9H1.2V-1.65H1.6V-1.9H1.9V0Z",
    );
    shade(c, ink, "M-1.9 0V-.55H1.9V0Z", 0.12);
    shape(c, ink.slate, "M-.85-1.7L0-2.7L.85-1.7Z");
    dark(c, ink, "M-.42.02V-.72Q0-1.35.42-.72V.02Z");
    for (const x of [-1.15, 1.15])
      dark(c, ink, `M${x - 0.1}-.8V-1.25H${x + 0.1}V-.8Z`);
    tower(c, ink, -2.1, 0.62, 2.6, 1.25);
    tower(c, ink, 2.1, 0.62, 2.6, 1.25);
  },
  inn: (c, ink) => {
    shape(c, ink.straw, "M-.95 0V-.95H.95V0Z");
    shade(c, ink, "M.2 0V-.95H.95V0Z");
    shape(c, ink.slate, "M-1.15-.88L-.72-1.75H.72L1.15-.88Z");
    shade(c, ink, "M.3-.88L.72-1.75L1.15-.88Z");
    shape(c, ink.straw, "M-.36-.85V-1.35L0-1.72L.36-1.35V-.85Z");
    dark(c, ink, "M-.2 0V-.55H.2V0ZM-.12-.98V-1.28H.12V-.98Z");
    dark(c, ink, "M-.72-.35V-.62H-.46V-.35ZM.46-.35V-.62H.72V-.35Z");
    shape(c, ink.paper, "M.5-1.72V-2.15H.74V-1.55Z");
  },
  /** An open shed with a saw as tall as a man, and planks beside it. */
  sawmill: (c, ink) => {
    shape(c, ink.straw, "M-1.2 0V-.85H1.05V0Z");
    shade(c, ink, "M-1.2 0V-.85H1.05V0Z", 0.3);
    c.beginPath();
    c.arc(0.1, -0.3, 0.5, 0, 7);
    c.fillStyle = ink.paper;
    c.fill();
    c.stroke();
    const teeth = new Path2D();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      teeth.moveTo(0.1 + Math.cos(a) * 0.5, -0.3 + Math.sin(a) * 0.5);
      teeth.lineTo(
        0.1 + Math.cos(a + 0.2) * 0.64,
        -0.3 + Math.sin(a + 0.2) * 0.64,
      );
    }
    c.stroke(teeth);
    shape(c, ink.rock, "M-1.55.05V-.22H1.35V.05Z");
    shape(c, ink.clay, "M-1.45-.78L-.95-1.55H.85L1.3-.78Z");
    shade(c, ink, "M.2-.78L.5-1.55H.85L1.3-.78Z");
    for (const x of [-1.2, 1.05]) c.stroke(new Path2D(`M${x} 0V-.8`));
  },
  logs: (c, ink) => {
    for (const [x, y] of [
      [-0.5, 0],
      [0, 0],
      [0.5, 0],
      [-0.25, -0.36],
      [0.25, -0.36],
      [0, -0.7],
    ] as const) {
      shape(
        c,
        ink.rock,
        `M${x} ${y - 0.42}l.55-.22a.2.2 0 0 1 .12.38l-.55.22Z`,
      );
      c.beginPath();
      c.arc(x, y - 0.22, 0.21, 0, 7);
      c.fillStyle = ink.straw;
      c.fill();
      c.stroke();
    }
  },
  stump: (c, ink) => {
    shape(c, ink.rock, "M-.24-.26L-.32.04Q0 .16.32.04L.24-.26Z");
    c.beginPath();
    c.ellipse(0, -0.27, 0.24, 0.11, 0, 0, 7);
    c.fillStyle = ink.straw;
    c.fill();
    c.stroke();
  },
  /** Water over a step in the rock: a dark ledge, white streaks down from it and foam where they land. */
  falls: (c, ink) => {
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      shape(c, ink.rock, "M.5-1Q.7-1.5 1.05-1.15Q1.6-1.1 1.75.02Q1.1.3.62.2Z");
      c.globalAlpha = 0.5;
      c.stroke(new Path2D("M.8-1Q1-.5.9.0M1.2-.85L1.3-.2"));
      c.restore();
    }
    c.fillStyle = ink.paper;
    c.fill(new Path2D("M-.6-1.05Q0-1.25.6-1.05L.72.2H-.72Z"));
    c.save();
    c.strokeStyle = ink.water;
    c.lineWidth = 0.13;
    c.stroke(
      new Path2D("M-.4-1L-.46.05M-.14-1.1L-.16-.1M.14-1L.17.1M.4-1.05L.47-.05"),
    );
    c.restore();
    c.lineWidth = 0.14;
    c.stroke(new Path2D("M-.62-1.05Q0-1.28.62-1.05"));
    c.fillStyle = ink.paper;
    for (const [x, y, r] of [
      [-0.62, 0.18, 0.2],
      [-0.3, 0.3, 0.24],
      [0.06, 0.28, 0.24],
      [0.38, 0.3, 0.22],
      [0.66, 0.16, 0.18],
    ] as const) {
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    }
  },
  well: (c, ink) => {
    shape(c, ink.paper, "M-.42 0V-.42H.42V0Z");
    c.stroke(new Path2D("M-.36-.42V-1M.36-.42V-1"));
    shape(c, ink.clay, "M-.58-.92L0-1.4L.58-.92Z");
  },
  statue: (c, ink) => {
    shape(c, ink.paper, "M-.4.05V-.4H.4V.05Z");
    shape(c, ink.ash, "M-.2-.4L-.24-1Q0-1.25.24-1L.2-.4Z");
    c.beginPath();
    c.arc(0, -1.3, 0.15, 0, 7);
    c.fillStyle = ink.ash;
    c.fill();
    c.stroke();
    c.stroke(new Path2D("M.24-.95L.52-1.6"));
  },
  boat: (c, ink) => {
    shape(c, ink.clay, "M-.75-.3Q0-.1.75-.3Q.55.16 0 .16Q-.55.16-.75-.3Z");
    c.stroke(new Path2D("M-.2-.14L-.55.3M.25-.14L.6.28"));
  },
  ship: (c, ink) => {
    c.stroke(new Path2D("M-.45-.3V-2.1M.35-.3V-2.4"));
    shape(c, ink.paper, "M-.95-.75Q-.45-.95.0-.72V-1.7Q-.45-1.9-.85-1.7Z");
    shape(c, ink.paper, "M-.05-.8Q.4-1 1-.75L.85-1.95Q.4-2.15.02-1.95Z");
    shade(c, ink, "M.45-.88Q.7-.9 1-.75L.85-1.95Q.65-2.06.45-2.06Z", 0.16);
    shape(
      c,
      ink.clay,
      "M-1.2-.5Q0-.28 1.35-.62Q1.1.12.7.14H-.75Q-1.1.1-1.2-.5Z",
    );
    shape(c, ink.slate, "M.35-2.4l.5.12l-.5.14Z");
    c.save();
    c.globalAlpha = 0.45;
    c.stroke(new Path2D("M-1.5.3Q-1.1.18-.7.3T.1.3T.9.3T1.6.28"));
    c.restore();
  } /** Columns that lost their roof. */,
  ruin: (c, ink) => {
    shape(c, ink.paper, "M-1 .08V-.16H1V.08Z");
    shape(c, ink.paper, "M-.85-.16V-1.35H-.5V-.16Z");
    shape(c, ink.paper, "M-.2-.16V-.72L-.04-.6L.14-.8V-.16Z");
    shape(c, ink.paper, "M.45-.16V-1.05L.62-1.2L.8-1V-.16Z");
    shape(c, ink.paper, "M-.98-1.35V-1.55H-.2L-.34-1.35Z");
    shade(
      c,
      ink,
      "M-.66-.16V-1.35H-.5V-.16ZM0-.16V-.62L.14-.8V-.16ZM.64-.16V-1.16L.8-1V-.16Z",
    );
  },
  /** A small temple on steps. */
  ziggurat: (c, ink) => {
    const top = steps(
      c,
      ink,
      [
        [1.7, 0.6],
        [1.2, 0.55],
      ],
      0.42,
    );
    shape(c, ink.paper, `M-.62 ${top}V${top - 0.6}H.62V${top}Z`);
    shape(
      c,
      ink.clay,
      `M-.85 ${top - 0.55}L-.55 ${top - 1}H.55L.85 ${top - 0.55}Z`,
    );
    dark(c, ink, `M-.2 ${top}V${top - 0.42}H.2V${top}Z`);
  },
  /** The greatest of them, half a city wide. */
  pyramid: (c, ink) => {
    c.save();
    c.lineWidth = 0.13;
    const top = steps(
      c,
      ink,
      [
        [5.2, 1.25],
        [4.15, 1.2],
        [3.1, 1.1],
        [2.1, 1],
      ],
      0.95,
    );
    shape(c, ink.paper, `M-1.3 ${top}V${top - 1.15}H1.3V${top}Z`);
    shade(c, ink, `M.55 ${top}V${top - 1.15}H1.3V${top}Z`);
    shape(
      c,
      ink.clay,
      `M-1.65 ${top - 1.1}L-1.15 ${top - 1.85}H1.15L1.65 ${top - 1.1}Z`,
    );
    dark(c, ink, `M-.4 ${top}V${top - 0.8}H.4V${top}Z`);
    // Sand has climbed its lowest step.
    shape(c, ink.sand, "M-5.9.35Q-4.6-.75-3.1.05Q-2.4.3-1.9.35Z");
    shape(c, ink.sand, "M5.9.35Q5-.5 3.9 0Q3.2.25 2.7.35Z");
    c.restore();
  },
  /** A temple under a serpent of stone that rears up with its hood spread. */
  serpent: (c, ink) => {
    c.save();
    c.lineWidth = 0.14;
    // The tail comes round the right side of the temple.
    shape(
      c,
      ink.rock,
      "M3.4-1.6Q6.4-2.5 6.1-.1Q5.9 1.5 3.7 1.75Q5 .9 4.9-.2Q4.8-1.1 3.3-.7Z",
    );
    // The hood.
    shape(
      c,
      ink.rock,
      "M-.95-3Q-1.5-4.6-3-5.9Q-4.3-7.3-3.6-8.9Q-2.6-10.9 0-11.1Q2.6-10.9 3.6-8.9Q4.3-7.3 3-5.9Q1.5-4.6.95-3Z",
    );
    shade(
      c,
      ink,
      "M.7-3Q1.6-5.4 1.5-7.6Q1.5-9.6.4-11.08Q2.7-10.8 3.6-8.9Q4.3-7.3 3-5.9Q1.5-4.6.95-3Z",
    );
    c.save();
    c.globalAlpha = 0.5;
    c.lineWidth = 0.08;
    c.stroke(
      new Path2D(
        "M-1.1-9.6Q-2.5-8.8-2.7-7.4M-1.1-8.6Q-2.1-7.8-2.1-6.6M1.1-9.6Q2.5-8.8 2.7-7.4M1.1-8.6Q2.1-7.8 2.1-6.6",
      ),
    );
    c.restore();
    // The throat, with the broad scales of a belly.
    shape(c, ink.straw, "M-1.05-2.4Q-1.25-5-.9-7.6H.9Q1.25-5 1.05-2.4Z");
    c.save();
    c.globalAlpha = 0.65;
    c.lineWidth = 0.08;
    let scales = "";
    for (let y = -7; y < -2.6; y += 0.5)
      scales += `M-1 ${y}Q0 ${y + 0.34} 1 ${y}`;
    c.stroke(new Path2D(scales));
    c.restore();
    // The head, from the front: horns, brow, eyes and fangs.
    shape(c, ink.straw, "M-1.05-9.7L-1.95-11.3L-.55-10.4Z");
    shape(c, ink.straw, "M1.05-9.7L1.95-11.3L.55-10.4Z");
    shape(
      c,
      ink.straw,
      "M-1.3-9.2Q-1.2-10.5 0-10.7Q1.2-10.5 1.3-9.2L.72-7.55Q0-7-.72-7.55Z",
    );
    shade(c, ink, "M.25-10.65Q1.2-10.4 1.3-9.2L.72-7.55Q.5-7.3.25-7.25Z");
    dark(
      c,
      ink,
      "M-1.05-9.25L-.3-8.85L-.4-8.6L-.95-8.8ZM1.05-9.25L.3-8.85L.4-8.6L.95-8.8Z",
    );
    c.fillStyle = ink.ember;
    c.fillRect(-0.78, -9, 0.2, 0.17);
    c.fillRect(0.58, -9, 0.2, 0.17);
    dark(c, ink, "M-.62-7.95Q0-8.2.62-7.95L.5-7.6Q0-7.3-.5-7.6Z");
    shape(
      c,
      ink.paper,
      "M-.46-7.98L-.32-7.3L-.2-7.98ZM.46-7.98L.32-7.3L.2-7.98Z",
    );
    // The temple at its foot.
    for (const x of [-3.1, 3.1]) {
      shape(c, ink.paper, `M${x - 0.55} 0V-3H${x + 0.55}V0Z`);
      shade(c, ink, `M${x + 0.1} 0V-3H${x + 0.55}V0Z`);
      shape(c, ink.straw, `M${x - 0.8}-2.9V-3.4H${x + 0.8}V-2.9Z`);
    }
    const top = steps(
      c,
      ink,
      [
        [3.9, 0.85],
        [2.9, 0.85],
      ],
      0.8,
    );
    shape(c, ink.paper, `M-1.6 ${top}V${top - 0.95}H1.6V${top}Z`);
    shape(
      c,
      ink.clay,
      `M-2 ${top - 0.9}L-1.5 ${top - 1.5}H1.5L2 ${top - 0.9}Z`,
    );
    dark(c, ink, `M-.45 ${top}V${top - 0.7}H.45V${top}Z`);
    c.restore();
  },
  /** Ribs of something huge out of the sand, and its skull. */
  bones: (c, ink) => {
    c.save();
    for (const [color, width] of [
      [ink.ink, 0.3],
      [ink.paper, 0.15],
    ] as const) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(
        new Path2D(
          "M-.5 0Q-.85-.9-.1-1.25M0 0Q-.3-1.05.45-1.35M.5 0Q.25-.95.95-1.2M1 0Q.85-.7 1.4-.9",
        ),
      );
    }
    c.restore();
    shape(c, ink.paper, "M-1.65.05L-1.5-.45Q-1.1-.75-.8-.4L-.85.05L-1.2-.05Z");
    c.fillStyle = ink.ink;
    c.fillRect(-1.22, -0.42, 0.16, 0.15);
  },
  /** A caravan wagon of the vulpera, with a round cover. */
  wagon: (c, ink) => {
    shape(c, ink.clay, "M-.8-.25V-.55H.8V-.25Z");
    shape(c, ink.paper, "M-.72-.55Q-.75-1.35 0-1.35Q.75-1.35.72-.55Z");
    shade(c, ink, "M.15-.55V-1.34Q.75-1.3.72-.55Z");
    c.stroke(
      new Path2D(
        "M-.3-.55Q-.35-1.2-.2-1.33M.3-.55Q.35-1.2.2-1.33M.8-.4L1.25-.15",
      ),
    );
    for (const x of [-0.45, 0.45]) {
      c.beginPath();
      c.arc(x, -0.14, 0.24, 0, 7);
      c.fillStyle = ink.straw;
      c.fill();
      c.stroke();
    }
  },
};
