/**
 * Why: small building blocks shared by wiki pages: loading state, not-found state and breadcrumbs.
 * Use in: wiki pages only.
 */
import { EmberwakeLoader } from "@/components/loading/EmberwakeLoader";
import { Text } from "@/components/ui/primitives";
import { Button } from "@mantine/core";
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
      <Text c="red">Nie udało się wczytać podręcznika.</Text>
      <Button size="xs" variant="light" onClick={retryHandbook}>
        Spróbuj ponownie
      </Button>
    </div>
  );
}

export function WikiNotFound({ what }: { what: string }) {
  return (
    <div className={s.empty}>
      Nie znaleziono: <code>{what}</code>.{" "}
      <Link to={WIKI_ROOT}>Wróć do podręcznika</Link>.
    </div>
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
