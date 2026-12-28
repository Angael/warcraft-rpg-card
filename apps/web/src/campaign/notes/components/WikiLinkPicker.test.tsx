// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, expect, it } from "vitest";
import { NoteBody } from "./NoteBody";

function Demo() {
  const [text, setText] = useState("");
  return (
    <NoteBody
      text={text}
      label="Treść"
      placeholder=""
      minRows={1}
      onChange={setText}
    />
  );
}

const field = () => screen.getByRole<HTMLTextAreaElement>("textbox");
const list = () => screen.queryByRole("listbox");
const names = () =>
  screen.getAllByRole("option").map((option) => option.firstChild?.textContent);
const current = () =>
  document.getElementById(field().getAttribute("aria-activedescendant") ?? "");

// userEvent reads `[` as the start of a key code: `[[` types one.
const open = async (query: string) => {
  const user = userEvent.setup({ delay: null });
  render(<Demo />);
  await user.click(field());
  await user.keyboard(`Ma [[[[${query}`);
  return user;
};

afterEach(cleanup);

it("offers entries while a link is typed and writes the one picked from the keyboard", async () => {
  const user = await open("pan");
  expect(names().length).toBeLessThanOrEqual(6);
  await user.keyboard("cerz");
  expect(names()[0]).toBe("Pancerz");
  expect(current()?.textContent).toBe("PancerzSłowo kluczowe");

  await user.keyboard("{ArrowDown}");
  expect(current()).toBe(screen.getAllByRole("option")[1]);
  await user.keyboard("{ArrowUp}{Enter}");
  expect(field().value).toBe("Ma [[Pancerz|keyword:pancerz]]");
  expect(list()).toBeNull();
  await user.keyboard(" i hełm");
  expect(field().value).toBe("Ma [[Pancerz|keyword:pancerz]] i hełm");
});

it("closes only the list on Escape, and Enter is a new line again", async () => {
  const user = await open("pancerz");
  await user.keyboard("{Escape}");
  expect(list()).toBeNull();
  expect(document.activeElement).toBe(field());
  await user.keyboard("a{Enter}");
  expect(field().value).toBe("Ma [[pancerza\n");
});

it("keeps the text open when an entry is clicked", async () => {
  const user = await open("pancerz");
  await user.click(screen.getAllByRole("option")[0] as HTMLElement);
  expect(document.activeElement).toBe(field());
  expect(field().value).toBe("Ma [[Pancerz|keyword:pancerz]]");
});
