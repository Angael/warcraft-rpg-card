/** "Nothing here" for an unknown wiki entry or kind, with a way back to the handbook home. */
import { EmptyState } from "@/ui";
import { Link } from "react-router";
import { WIKI_ROOT } from "../lib/kinds";

export function WikiNotFound({ what }: { what: string }) {
  return (
    <EmptyState title="Nie znaleziono">
      <code>{what}</code> · <Link to={WIKI_ROOT}>Wróć do podręcznika</Link>
    </EmptyState>
  );
}
