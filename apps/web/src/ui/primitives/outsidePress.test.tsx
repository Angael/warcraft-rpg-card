// @vitest-environment happy-dom
// Covers closing a tooltip opened from inside another layer: a press elsewhere in that layer is a press outside.
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { Popover } from "./Popover";
import { Sheet } from "./Sheet";
import { Tooltip } from "./Tooltip";

afterEach(cleanup);

const body = (
  <>
    <p>Obok</p>
    <Tooltip
      content={
        <Tooltip label="Wzór">
          <span>Obrażenia</span>
        </Tooltip>
      }
    >
      <span>Lodowy Pocisk</span>
    </Tooltip>
  </>
);

const tap = (user: ReturnType<typeof userEvent.setup>, text: string) =>
  user.pointer({ keys: "[TouchA]", target: screen.getByText(text) });

const openBothThenLeave = async (user: ReturnType<typeof userEvent.setup>) => {
  await tap(user, "Lodowy Pocisk");
  await screen.findByText("Obrażenia");
  await tap(user, "Obrażenia");
  await screen.findByText("Wzór");
  // The card stays while its own tooltip is open.
  screen.getByText("Obrażenia");
  await tap(user, "Obok");
  await waitFor(() => {
    expect(screen.queryByText("Wzór")).toBeNull();
    expect(screen.queryByText("Obrażenia")).toBeNull();
  });
  screen.getByText("Obok");
};

it("closes tooltips on a tap elsewhere in a sheet", async () => {
  render(
    <Sheet opened onClose={() => {}} title="Mag">
      {body}
    </Sheet>,
  );
  await openBothThenLeave(userEvent.setup());
});

it("closes tooltips on a tap elsewhere in a popover", async () => {
  const user = userEvent.setup();
  render(
    <Popover title="Mag" trigger={<button type="button">Otwórz</button>}>
      {body}
    </Popover>,
  );
  await user.click(screen.getByText("Otwórz"));
  await openBothThenLeave(user);
});
