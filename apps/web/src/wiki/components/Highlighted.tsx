/**
 * Why: wraps the parts of a label that match the search query in <mark>, using the same diacritic-folding
 * matcher as the ranking, so "zelazn" lights up "Żelazny".
 * Use in: search result rows (quick find, finder pages).
 */
import type { ReactNode } from "react";
import { highlightRanges } from "../lib/search";

export function Highlighted({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const out: ReactNode[] = [];
  let pos = 0;
  for (const [a, b] of highlightRanges(text, query)) {
    if (a < pos) continue;
    if (a > pos) out.push(text.slice(pos, a));
    out.push(<mark key={a}>{text.slice(a, b)}</mark>);
    pos = b;
  }
  out.push(text.slice(pos));
  return <>{out}</>;
}
