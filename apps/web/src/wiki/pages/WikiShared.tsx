/** Renders the shared breadcrumb trail at the top of wiki pages. */
import { ChevronRight } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router";
import { WIKI_ROOT } from "../lib/kinds";
import s from "./wiki.module.css";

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
