/**
 * Why: the painted part of the world map (sea shelf, land by terrain, hex grid, borders), which never changes while
 * the map moves, so it renders once.
 * Use in: WorldMap and WorldMapTeaser, inside an <svg> in map units.
 * Keep out: names, markers and what is pointed at.
 */
import { memo } from "react";
import s from "./WorldMap.module.css";
import { getHexMap } from "./worldMap";
import { REGIONS } from "./worldMapData";

export const MapLand = memo(function MapLand({
  withGrid = true,
}: { withGrid?: boolean }) {
  const { shapes, grid } = getHexMap();
  const land = REGIONS.map(({ id }) => shapes.get(id)?.path ?? "").join("");
  return (
    <>
      <path className={s.shelf} data-depth="far" d={land} />
      <path className={s.shelf} data-depth="near" d={land} />
      <path className={s.coast} d={land} />
      {REGIONS.map(({ id, terrain }) => (
        <path
          key={id}
          className={s.region}
          data-terrain={terrain}
          d={shapes.get(id)?.path}
        />
      ))}
      {withGrid ? <path className={s.grid} d={grid} /> : null}
      <path className={s.borders} d={land} />
    </>
  );
});
