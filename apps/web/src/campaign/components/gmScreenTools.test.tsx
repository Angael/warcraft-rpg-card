// @vitest-environment happy-dom
/** The leaves of the GM's screen: the handbook searched and read in place, and the GM's own tools. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, it } from "vitest";
import { GmHelpers } from "./GmHelpers";
import { RuleCrib } from "./RuleCrib";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const button = (name: string) => screen.getByRole("button", { name });
const field = () => screen.getByRole<HTMLInputElement>("combobox");
const title = () => screen.getByRole("article").querySelector("h3");

it("opens an entry and its links in the leaf, and goes back the same way", () => {
  render(<RuleCrib />, { wrapper: MemoryRouter });
  fireEvent.click(button("Szukaj w podręczniku"));
  expect(document.activeElement).toBe(field());
  fireEvent.change(field(), { target: { value: "trafienie krytyczne" } });
  fireEvent.keyDown(field(), { key: "Enter" });
  expect(title()?.textContent).toBe("Trafienie krytyczne");

  const link = screen
    .getByRole("article")
    .querySelector<HTMLElement>("a[data-entry-id]");
  if (!link) throw new Error("no link in the entry");
  fireEvent.click(link);
  expect(title()?.textContent).not.toBe("Trafienie krytyczne");

  // A crib looked at meanwhile does not lose the place.
  fireEvent.click(button("Rany"));
  fireEvent.click(button("Szukaj w podręczniku"));
  fireEvent.click(button("Wróć"));
  expect(title()?.textContent).toBe("Trafienie krytyczne");
  fireEvent.keyDown(field(), { key: "Escape" });
  expect(screen.queryByRole("article")).toBeNull();
  expect(screen.getAllByRole("option").length).toBeGreaterThan(0);

  // With nothing typed, what was read last is at hand.
  fireEvent.keyDown(field(), { key: "Escape" });
  expect(field().value).toBe("");
  expect(screen.getAllByRole("option")).toHaveLength(2);
});

it("counts for the GM and keeps the notes of each campaign apart", () => {
  const { rerender } = render(<GmHelpers campaignId="a" />);
  fireEvent.change(screen.getByLabelText("Rzut"), { target: { value: "95" } });
  expect(
    screen.getByRole("region", { name: "Stopnie sukcesu" }).textContent,
  ).toContain("porażki, Pech");
  fireEvent.change(screen.getByLabelText("Liczby do zsumowania"), {
    target: { value: "18 + 7 - 4" },
  });
  expect(screen.getByText("= 21")).toBeTruthy();

  const notes = () =>
    screen.getByLabelText<HTMLTextAreaElement>("Szybkie notatki");
  fireEvent.change(notes(), { target: { value: "Ork ma klucz" } });
  rerender(<GmHelpers campaignId="b" />);
  expect(notes().value).toBe("");
  rerender(<GmHelpers campaignId="a" />);
  expect(notes().value).toBe("Ork ma klucz");
});
