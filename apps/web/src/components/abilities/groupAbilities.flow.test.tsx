// @vitest-environment happy-dom
/** The "Grupuj zdolności" switch: off by default (active first, passive last), remembered after a reload. */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";

// The group label is a paragraph; an ability of the same name is an <h4>.
const groupLabel = () => screen.queryByText("Dzikość", { selector: "p" });
const findToggle = () =>
  screen.findByRole<HTMLInputElement>("switch", { name: "Grupuj zdolności" });

it("abilities are one list until circles are grouped", async () => {
  seedSave(sali);
  const user = await openApp("/abilities");
  const toggle = await findToggle();
  expect(toggle.checked).toBe(false);
  expect(groupLabel()).toBeNull();

  const passive = screen
    .getAllByRole("article")
    .map((card) =>
      /pasywna( ·|$)/.test(
        card.querySelector("h4")?.parentElement?.nextElementSibling
          ?.textContent ?? "",
      ),
    );
  expect(passive).toContain(true);
  expect(passive).toContain(false);
  expect(passive).toEqual([...passive].sort((a, b) => Number(a) - Number(b)));

  await user.click(toggle);
  expect(groupLabel()).not.toBeNull();

  await openApp("/abilities");
  expect((await findToggle()).checked).toBe(true);
  expect(groupLabel()).not.toBeNull();
});
