/**
 * Why: the wizard shows handbook prose and fields (race description, "Rozmiar", "Języki") and reads
 * the starting size from them. Those live in the ~3 MB entry data, so the wizard route loads it
 * through the wiki loader with a dynamic import, keeping it out of the sheet's main chunk.
 * Use in: the creation wizard only.
 */
import type { HandbookIndex } from "@/wiki/lib/handbook";
import { useEffect, useState } from "react";

export function useCreationHandbook(): HandbookIndex | undefined {
  const [handbook, setHandbook] = useState<HandbookIndex>();
  useEffect(() => {
    let live = true;
    import("@/wiki/lib/loadHandbook")
      .then(({ loadHandbook }) => loadHandbook())
      .then((index) => {
        if (live) setHandbook(index);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return handbook;
}
