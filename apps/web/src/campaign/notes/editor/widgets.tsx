/**
 * Why: what stands in the live Markdown in place of its marks: bullets, tick boxes, rules, callout titles and whole tables.
 * Use in: liveMarkdown. Keep out: where they go (liveMarkdown).
 */
import { type EditorView, WidgetType } from "@codemirror/view";
import { type Root, createRoot } from "react-dom/client";
import { NoteText } from "../components/NoteText";
import s from "./liveMarkdown.module.css";

const element = (tag: string, className: string | undefined, text = "") => {
  const made = document.createElement(tag);
  made.className = className ?? "";
  made.textContent = text;
  return made;
};

/** "•" or "1." */
export class MarkerWidget extends WidgetType {
  readonly text: string;
  constructor(text: string) {
    super();
    this.text = text;
  }
  eq(other: MarkerWidget) {
    return other.text === this.text;
  }
  toDOM() {
    return element("span", s.marker, this.text);
  }
  ignoreEvent() {
    return false;
  }
}

export class TaskWidget extends WidgetType {
  readonly isChecked: boolean;
  constructor(isChecked: boolean) {
    super();
    this.isChecked = isChecked;
  }
  eq(other: TaskWidget) {
    return other.isChecked === this.isChecked;
  }
  toDOM(view: EditorView) {
    const place = element("span", s.marker);
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = this.isChecked;
    box.tabIndex = -1;
    box.setAttribute("aria-label", "Zrobione");
    // The caret stays where it was.
    box.onmousedown = (event) => event.preventDefault();
    box.onclick = (event) => {
      event.preventDefault();
      const line = view.state.doc.lineAt(view.posAtDOM(place));
      const at = line.text.search(/\[[ xX]\]/);
      if (at < 0) return;
      view.dispatch({
        changes: {
          from: line.from + at + 1,
          to: line.from + at + 2,
          insert: this.isChecked ? " " : "x",
        },
        userEvent: "input",
      });
    };
    place.append(box);
    return place;
  }
}

export class RuleWidget extends WidgetType {
  eq() {
    return true;
  }
  toDOM() {
    return element("span", s.rule);
  }
  ignoreEvent() {
    return false;
  }
}

/** A callout's title when the GM gave none. */
export class TitleWidget extends WidgetType {
  readonly text: string;
  constructor(text: string) {
    super();
    this.text = text;
  }
  eq(other: TitleWidget) {
    return other.text === this.text;
  }
  toDOM() {
    return element("span", undefined, this.text);
  }
  ignoreEvent() {
    return false;
  }
}

const roots = new WeakMap<HTMLElement, Root>();

/** The whole table as the players get it. A press opens its raw lines at the row that was pressed. */
export class TableWidget extends WidgetType {
  readonly text: string;
  constructor(text: string) {
    super();
    this.text = text;
  }
  eq(other: TableWidget) {
    return other.text === this.text;
  }
  toDOM(view: EditorView) {
    const place = element("div", s.table);
    const root = createRoot(place);
    roots.set(place, root);
    root.render(<NoteText text={this.text} />);
    place.onmousedown = (event) => {
      if (!(event.target instanceof Element) || event.target.closest("a"))
        return;
      event.preventDefault();
      const row = event.target.closest("tr");
      const index = row ? [...place.querySelectorAll("tr")].indexOf(row) : 0;
      const { doc } = view.state;
      const first = doc.lineAt(view.posAtDOM(place)).number;
      // The second raw line is the rule under the header.
      const line = doc.line(
        Math.min(doc.lines, first + (index > 0 ? index + 1 : 0)),
      );
      view.dispatch({ selection: { anchor: line.to } });
      view.focus();
    };
    return place;
  }
  destroy(place: HTMLElement) {
    const root = roots.get(place);
    // React may be in the middle of drawing the page that closes the editor.
    setTimeout(() => root?.unmount());
  }
}
