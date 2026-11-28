/**
 * Why: small building blocks shared by wiki pages: loading state, not-found state and breadcrumbs.
 * Use in: wiki pages only.
 */
import { Button, EmberwakeLoader, EmptyState, Text } from "@/ui";
import { ChevronRight } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router";
import { WIKI_ROOT } from "../lib/kinds";
import { retryHandbook, useHandbookError } from "../lib/loadHandbook";
import s from "./wiki.module.css";

export function WikiLoading() {
  const error = useHandbookError();
  if (error) return <HandbookLoadError />;
  return <EmberwakeLoader label="Wczytywanie podręcznika…" />;
}

/** Shown when the handbook chunks failed to download; offers a retry. */
export function HandbookLoadError() {
  return (
    <div className={s.loading}>
      <Text color="danger">Nie udało się wczytać podręcznika.</Text>
      <Button size="xs" variant="light" onClick={retryHandbook}>
        Spróbuj ponownie
      </Button>
    </div>
  );
}

export function WikiNotFound({ what }: { what: string }) {
  return (
    <EmptyState title="Nie znaleziono">
      <code>{what}</code> · <Link to={WIKI_ROOT}>Wróć do podręcznika</Link>
    </EmptyState>
  );
}

export function Crumbs({ items }: { items: ReactNode[] }) {
  return (
    <nav className={s.crumbs} aria-label="Ścieżka">
      <Link to={WIKI_ROOT}>Podręcznik</Link>
      {items.filter(Boolean).map((item, i) => (
        <Fragment key={i}>
          <ChevronRight size={12} className={s.crumbSep} aria-hidden="true" />
          {item}
        </Fragment>
      ))}
    </nav>
  );
}
