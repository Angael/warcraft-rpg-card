/**
 * Why: interactive grid preview of area-of-effect keywords (Obszarowe, Pierścień, Przeszycie, Rozbłysk, Stożek,
 * Okrzyk), so the handbook's verbal shape rules can be seen on squares.
 * Use in: WikiEntryPage main card for the matching `keyword:*` entries (see AREA_SHAPE_IDS).
 * Keep out: combat logic / targeting rules for the sheet — this is a wiki illustration only.
 */
import { NumberStepper, Segmented } from "@/ui";
import { useState } from "react";
import s from "./AreaShapeViz.module.css";

type Shape = "square" | "ring" | "line" | "burst" | "cone" | "shout";

export const AREA_SHAPE_IDS: Partial<Record<string, Shape>> = {
  "keyword:obszarowe_x": "square",
  "keyword:pierscien_x": "ring",
  "keyword:przeszycie_x": "line",
  "keyword:rozblysk": "burst",
  "keyword:stozek": "cone",
  "keyword:okrzyk": "shout",
};

const INPUT: Record<
  Shape,
  { label: string; def: number; min: number; max: number } | null
> = {
  square: { label: "Rozmiar obszaru (X)", def: 3, min: 1, max: 15 },
  ring: { label: "Rozmiar pierścienia (X)", def: 4, min: 3, max: 15 },
  line: { label: "Zasięg (pola)", def: 6, min: 1, max: 12 },
  burst: null,
  cone: null,
  shout: { label: "Promień (j.)", def: 3, min: 1, max: 10 },
};

/** Diagonal step costs 1.5 j. (handbook: 1 j. / 1,5 j. po skosie). */
const dist = (dx: number, dy: number) => {
  const a = Math.abs(dx);
  const b = Math.abs(dy);
  return Math.max(a, b) + 0.5 * Math.min(a, b);
};

type Dir = "straight" | "diagonal";

/** Cells hit (relative to caster at 0,0; y grows downward) and whether the caster sits on the map. */
function cellsFor(
  shape: Shape,
  n: number,
  dir: Dir,
): { hit: Set<string>; caster: boolean } {
  const hit = new Set<string>();
  const add = (x: number, y: number) => hit.add(`${x},${y}`);
  switch (shape) {
    case "square":
    case "ring": {
      // Centered on target point; even X → top-left of the middle cells is (0,0).
      const lo = -Math.floor((n - 1) / 2);
      for (let y = lo; y < lo + n; y++)
        for (let x = lo; x < lo + n; x++) {
          const edge =
            y === lo || y === lo + n - 1 || x === lo || x === lo + n - 1;
          if (shape === "square" || edge) add(x, y);
        }
      return { hit, caster: false };
    }
    case "line":
      for (let i = 1; i <= n; i++) dir === "straight" ? add(0, -i) : add(i, -i);
      return { hit, caster: true };
    case "burst":
      for (let y = -1; y <= 1; y++)
        for (let x = -1; x <= 1; x++) if (x || y) add(x, y);
      return { hit, caster: true };
    case "cone":
      if (dir === "straight") {
        // 1 cell adjacent, widening by one each side for 3 rows.
        for (let r = 1; r <= 3; r++)
          for (let x = -(r - 1); x <= r - 1; x++) add(x, -r);
      } else {
        // Diagonal: starts at the corner cell, sides run 3 cells along each axis.
        for (let y = 1; y <= 3; y++) for (let x = 1; x <= 3; x++) add(x, -y);
      }
      return { hit, caster: true };
    case "shout": {
      const r = Math.ceil(n);
      for (let y = -r; y <= r; y++)
        for (let x = -r; x <= r; x++)
          if ((x || y) && dist(x, y) <= n) add(x, y);
      return { hit, caster: true };
    }
  }
}

export function AreaShapeViz({ entryId }: { entryId: string }) {
  const shape = AREA_SHAPE_IDS[entryId];
  const input = shape ? INPUT[shape] : null;
  const [n, setN] = useState(input?.def ?? 0);
  const [dir, setDir] = useState<Dir>("straight");
  if (!shape) return null;

  const { hit, caster } = cellsFor(shape, n, dir);
  const pts = [...hit].map((k) => k.split(",").map(Number) as [number, number]);
  if (caster) pts.push([0, 0]);
  const pad = 1;
  const minX = Math.min(...pts.map((p) => p[0])) - pad;
  const maxX = Math.max(...pts.map((p) => p[0])) + pad;
  const minY = Math.min(...pts.map((p) => p[1])) - pad;
  const maxY = Math.max(...pts.map((p) => p[1])) + pad;
  const cols = maxX - minX + 1;
  const rows = maxY - minY + 1;
  const hasDir = shape === "line" || shape === "cone";

  return (
    <div className={s.wrap}>
      <div className={s.controls}>
        <div className={s.title}>Wizualizacja obszaru</div>
        {input ? (
          <div className={s.param}>
            <span>{input.label}</span>
            <NumberStepper
              label={input.label}
              value={n}
              min={input.min}
              max={input.max}
              step={shape === "shout" ? 0.5 : 1}
              decimals={shape === "shout" ? 1 : 0}
              onChange={setN}
            />
          </div>
        ) : (
          <div className={s.note}>Kształt stały — bez parametru.</div>
        )}
        {hasDir ? (
          <Segmented
            fullWidth
            size="sm"
            aria-label="Kierunek"
            value={dir}
            onChange={setDir}
            options={[
              { value: "straight", label: "Prosto" },
              { value: "diagonal", label: "Po skosie" },
            ]}
          />
        ) : null}
        <div className={s.legend}>
          {caster ? (
            <span>
              <i className={s.casterSw} /> Użytkownik
            </span>
          ) : (
            <span>
              <i className={s.centerSw} /> Środek (cel zasięgu)
            </span>
          )}
          <span>
            <i className={s.hitSw} /> Pole objęte ({hit.size})
          </span>
          {shape === "line" ? (
            <span className={s.note}>
              Trafia pierwszy cel + maks. X kolejnych na linii.
            </span>
          ) : null}
          {shape === "shout" ? (
            <span className={s.note}>Skos liczony jako 1,5 j.</span>
          ) : null}
        </div>
      </div>
      <div
        className={s.grid}
        style={{ gridTemplateColumns: `repeat(${cols}, var(--cell))` }}
        role="img"
        aria-label={`Siatka ${cols}×${rows}, ${hit.size} pól objętych`}
      >
        {Array.from({ length: rows * cols }, (_, i) => {
          const x = minX + (i % cols);
          const y = minY + Math.floor(i / cols);
          const isCaster = caster && x === 0 && y === 0;
          const isHit = hit.has(`${x},${y}`);
          const isCenter = !caster && x === 0 && y === 0;
          return (
            <div
              key={i}
              className={[
                s.cell,
                isHit && s.hit,
                isCaster && s.caster,
                isCenter && s.center,
              ]
                .filter(Boolean)
                .join(" ")}
            />
          );
        })}
      </div>
    </div>
  );
}
