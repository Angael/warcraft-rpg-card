/**
 * Why: which addresses in a note anyone may follow: the web, mail and the app's own wiki. The GM's text reaches players.
 * Use in: NoteText and the live editor, so a link works in both or in neither. Keep out: rendering.
 */
import { WIKI_ROOT } from "@/wiki/lib/kinds";

const isSafeLink = (href: string) =>
  /^(https?:|mailto:)/i.test(href) || href.startsWith(`${WIKI_ROOT}/`);

/** Where a written address leads: "example.com" and "a@b.pl" get their beginning. null: nowhere anyone may go. */
export const linkTo = (address: string): string | null => {
  if (isSafeLink(address)) return address;
  if (/^[^\s@:/]+@[\w-]+(\.[\w-]+)+$/.test(address)) return `mailto:${address}`;
  return /^[\w-]+(\.[\w-]+)+([/?#]|$)/.test(address)
    ? `https://${address}`
    : null;
};
