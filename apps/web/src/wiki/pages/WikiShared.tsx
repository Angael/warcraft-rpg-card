/** Renders the shared breadcrumb trail at the top of wiki pages. */
import { ChevronRight } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { WIKI_ROOT } from "../lib/kinds";
import s from "./wiki.module.css";

export function Crumbs({
  items,
  showMarkdown = true,
}: { items: ReactNode[]; showMarkdown?: boolean }) {
  return (
    <nav className={s.crumbs} aria-label="Ścieżka">
      <Link to={WIKI_ROOT}>Podręcznik</Link>
      {items.filter(Boolean).map((item, i) => (
        <Fragment key={i}>
          <ChevronRight size={12} className={s.crumbSep} aria-hidden="true" />
          {item}
        </Fragment>
      ))}
      {showMarkdown && <MarkdownLink />}
    </nav>
  );
}

export function MarkdownLink({ id }: { id?: string }) {
  const { pathname } = useLocation();
  const href = id
    ? `/wiki/wpis/${encodeURIComponent(id)}.md`
    : `${pathname.replace(/\/$/, "")}.md`;
  return (
    <a
      className={s.markdown}
      rel="alternate"
      type="text/markdown"
      href={href}
      aria-label={id ? "Markdown wpisu" : "Markdown strony"}
    >
      Markdown
    </a>
  );
}
