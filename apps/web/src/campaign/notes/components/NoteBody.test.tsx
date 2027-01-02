import { EditorView } from "@codemirror/view";
// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { NoteBody } from "./NoteBody";

afterEach(cleanup);

it("sends what is written, and takes a change from elsewhere without sending it back", () => {
  const onChange = vi.fn();
  const body = (text: string) => (
    <NoteBody text={text} label="Treść" placeholder="" onChange={onChange} />
  );
  const { rerender } = render(body("Port nocą"));
  const view = EditorView.findFromDOM(
    screen.getByRole("textbox", { name: "Treść" }),
  );
  if (!view) throw new Error("no editor");
  view.dispatch({
    changes: { from: 4, insert: "owy" },
    selection: { anchor: 7 },
  });
  expect(onChange).toHaveBeenCalledExactlyOnceWith("Portowy nocą");

  rerender(body("Stary Portowy\nnocą"));
  expect(view.state.doc.toString()).toBe("Stary Portowy\nnocą");
  expect(onChange).toHaveBeenCalledOnce();
});
