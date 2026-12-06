/** Shares the wiki's loading, failure and missing-entry UI across pages and inline sections. */
import { Button, EmberwakeLoader, EmptyState, Text } from "@/ui";
import type { HandbookEntry } from "@wrpg/handbook";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { type EntryResult, useEntries } from "../lib/contentFiles";
import { WIKI_ROOT } from "../lib/kinds";
import s from "./EntryLoading.module.css";

export function WikiLoading({ retry }: { retry?: () => void } = {}) {
  if (!retry) return <EmberwakeLoader label="Wczytywanie podręcznika…" />;
  return (
    <div className={s.loading}>
      <Text color="danger">Nie udało się wczytać podręcznika.</Text>
      <Button size="xs" variant="light" onClick={retry}>
        Spróbuj ponownie
      </Button>
    </div>
  );
}

export function EntryPending({
  id,
  result,
}: {
  id: string;
  result: Exclude<EntryResult, { status: "ready" }>;
}) {
  if (result.status === "missing") return <WikiNotFound what={id} />;
  return (
    <WikiLoading retry={result.status === "error" ? result.retry : undefined} />
  );
}

/** Wait for the full entries used by an inline section, independently of the rest of the page. */
export function LoadedEntries({
  ids,
  children,
}: {
  ids: readonly string[];
  children: (entries: HandbookEntry[]) => ReactNode;
}) {
  const results = useEntries(ids);
  const entries: HandbookEntry[] = [];
  for (const [i, result] of results.entries()) {
    if (result.status !== "ready")
      return <EntryPending id={ids[i]!} result={result} />;
    entries.push(result.entry);
  }
  return children(entries);
}

export function WikiNotFound({ what }: { what: string }) {
  return (
    <EmptyState title="Nie znaleziono">
      <code>{what}</code> · <Link to={WIKI_ROOT}>Wróć do podręcznika</Link>
    </EmptyState>
  );
}
