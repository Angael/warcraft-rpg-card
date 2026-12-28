import { cx } from "@/ui";
import { WIKI_ROOT } from "@/wiki/lib/kinds";
/**
 * Why: a note's text as Markdown, the way Obsidian shows it: headings, emphasis, lists and task lists, quotes and callouts,
 * code, tables, rules; web addresses are links. The GM's text reaches players, so HTML in it is dropped, never
 * rendered; pictures by address are left out and only wiki entry and http(s)/mailto links are kept.
 * Use in: every place that shows a note's text (viewer, captions, the GM's read view). Keep out: editing (NoteBody).
 */
import ReactMarkdown, {
  type Components,
  defaultUrlTransform,
} from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { remarkCallouts } from "../markdown/callouts";
import { remarkHandbookLinks } from "../markdown/handbookLinks";
import s from "./NoteText.module.css";

const SAFE_LINK = /^(https?:|mailto:)/i;

const components: Components = {
  a: ({ href, children }) =>
    href ? (
      <a href={href} target="_blank" rel="noreferrer noopener">
        {children}
      </a>
    ) : (
      <>{children}</>
    ),
  // Tables scroll on their own on phones instead of widening the page.
  table: ({ children }) => (
    <div className={s.tableBox}>
      <table>{children}</table>
    </div>
  ),
  input: ({ checked, type }) =>
    type === "checkbox" ? (
      <input type="checkbox" checked={checked ?? false} disabled readOnly />
    ) : null,
};

/** One Enter is a new line, as in Obsidian. */
const REMARK = [remarkGfm, remarkBreaks, remarkCallouts, remarkHandbookLinks];

export function NoteText({
  text,
  className,
}: { text: string; className?: string }) {
  return (
    <div className={cx(s.text, className)}>
      <ReactMarkdown
        remarkPlugins={REMARK}
        components={components}
        skipHtml
        disallowedElements={["img"]}
        unwrapDisallowed
        urlTransform={(url) => {
          const safe = defaultUrlTransform(url);
          return SAFE_LINK.test(safe) || safe.startsWith(`${WIKI_ROOT}/wpis/`)
            ? safe
            : "";
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
