/** A note's text as it was typed: its lines are kept and web addresses are links. Use in: every place that shows one. */
import s from "./NoteText.module.css";

const ADDRESS = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]])/;

export function NoteText({ text }: { text: string }) {
  return (
    <div className={s.text}>
      {text.split(ADDRESS).map((part, i) =>
        // Every second part is what the pattern caught.
        i % 2 ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: parts of one fixed text
          <a key={i} href={part} target="_blank" rel="noreferrer">
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </div>
  );
}
