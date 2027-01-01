/**
 * Why: which addresses in a note anyone may follow: the web, mail and the app's own wiki. The GM's text reaches players.
 * Use in: NoteText and the live editor. Keep out: rendering.
 */
import { WIKI_ROOT } from "@/wiki/lib/kinds";

export const isSafeLink = (href: string) =>
  /^(https?:|mailto:)/i.test(href) || href.startsWith(`${WIKI_ROOT}/`);
