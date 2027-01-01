/**
 * Why: Ctrl+B and Ctrl+I in the live Markdown: puts the marks around the chosen words, or around the word at the caret, and
 * takes them off again. Use in: NoteBody's keys. Keep out: drawing (liveMarkdown).
 */
import { EditorSelection } from "@codemirror/state";
import type { Command } from "@codemirror/view";

/** How many stars stand right before `from` and right after `to`, at most as many on both sides. */
const starsAround = (text: string, from: number, to: number) => {
  let count = 0;
  while (text[from - count - 1] === "*" && text[to + count] === "*") count++;
  return count;
};

/** `**` bold, `*` italic. */
export const toggleStars =
  (stars: "*" | "**"): Command =>
  ({ state, dispatch }) => {
    const text = state.doc.toString();
    const size = stars.length;
    dispatch(
      state.update(
        state.changeByRange((range) => {
          const { from, to } = range.empty
            ? (state.wordAt(range.head) ?? range)
            : range;
          const around = starsAround(text, from, to);
          // Three stars are both; one is only italic, two only bold.
          const isOn = size === 2 ? around >= 2 : around % 2 === 1;
          return isOn
            ? {
                changes: [
                  { from: from - size, to: from },
                  { from: to, to: to + size },
                ],
                range: EditorSelection.range(
                  range.anchor - size,
                  range.head - size,
                ),
              }
            : {
                changes: [
                  { from, insert: stars },
                  { from: to, insert: stars },
                ],
                range: EditorSelection.range(
                  range.anchor + size,
                  range.head + size,
                ),
              };
        }),
        { userEvent: "input", scrollIntoView: true },
      ),
    );
    return true;
  };
