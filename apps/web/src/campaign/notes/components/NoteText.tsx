import { cx } from "@/ui";
/**
 * Why: a note's text as Markdown, the way Obsidian shows it: headings, emphasis, lists and task lists, quotes and callouts,
 * code, tables, rules; web addresses are links. The GM's text reaches players, so HTML in it is dropped, never
 * rendered; pictures by address are left out and only wiki entry and http(s)/mailto links are kept.
 * Use in: every place that shows a note's text (viewer, captions, tiles, the players' table). `excerpt`: only to look at, inside a button. Keep out: editing (NoteBody).
 */
import ReactMarkdown, {
  type Components,
  defaultUrlTransform,
} from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { remarkCallouts } from "../markdown/callouts";
import { isSafeLink } from "../markdown/links";
import s from "./NoteText.module.css";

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

/** Inside a button nothing else can be pressed. */
const EXCERPT: Components = {
  ...components,
  a: ({ children }) => <>{children}</>,
};

/** One Enter is a new line, as in Obsidian. */
const REMARK = [remarkGfm, remarkBreaks, remarkCallouts];

export function NoteText({
  text,
  className,
  excerpt = false,
}: { text: string; className?: string; excerpt?: boolean }) {
  return (
    <div className={cx(s.text, excerpt && s.excerpt, className)}>
      <ReactMarkdown
        remarkPlugins={REMARK}
        components={excerpt ? EXCERPT : components}
        skipHtml
        disallowedElements={["img"]}
        unwrapDisallowed
        urlTransform={(url) => {
          const safe = defaultUrlTransform(url);
          return isSafeLink(safe) ? safe : "";
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
