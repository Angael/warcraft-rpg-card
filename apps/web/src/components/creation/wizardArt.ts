/**
 * Why: the picture of every option the wizard offers. An origin without its own picture borrows its
 * race's, marked `borrowed`, so the tile can say it is not a portrait of that very people.
 * Use in: the creation wizard. Keep out: paths of the pictures (components/shared/handbookArt).
 */
import {
  RACE_ART,
  classArt,
  classEmblem,
  originArt,
  pathArt,
} from "@/components/shared/handbookArt";
import { isClassId, isClassPathId, isOriginId, isRaceId } from "@/types/enums";

export interface OptionArt {
  src: string | undefined;
  borrowed?: true;
  emblem?: string;
}

export const optionArt = (id: string): OptionArt => {
  if (isRaceId(id)) return { src: RACE_ART[id].src };
  if (isClassId(id)) return { src: classArt(id), emblem: classEmblem(id) };
  if (isClassPathId(id)) return { src: pathArt(id) };
  if (!isOriginId(id)) return { src: undefined };
  const own = originArt(id);
  if (own) return { src: own };
  const race = `race:${id.split(":")[1]}`;
  return {
    src: isRaceId(race) ? RACE_ART[race].src : undefined,
    borrowed: true,
  };
};

/** Loads the pictures of a step before it opens. */
export const preloadArt = (ids: readonly string[]) => {
  for (const id of ids) {
    const { src, emblem } = optionArt(id);
    for (const url of [src, emblem]) if (url) new Image().src = url;
  }
};
