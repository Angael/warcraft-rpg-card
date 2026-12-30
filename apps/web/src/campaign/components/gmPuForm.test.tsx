// @vitest-environment happy-dom
/** The GM's PU form starts from what each character already has and sends only the changed totals. */
import { createDefaultCharacter } from "@/types/character";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { GmPuForm } from "./AwardXpDialog";

afterEach(cleanup);

it("sends the corrected total of the one character that changed", async () => {
  const user = userEvent.setup();
  const onSave = vi.fn();
  const character = createDefaultCharacter();
  render(
    <GmPuForm
      heroes={[
        {
          participantId: "a",
          name: "Sali",
          character: {
            ...character,
            extraPu: [{ id: "gm", pu: 2, reason: "" }],
          },
        },
        { participantId: "b", name: "Grom", character },
      ]}
      sending={false}
      error={null}
      onCancel={() => {}}
      onSave={onSave}
    />,
  );
  const save = screen.getByRole<HTMLButtonElement>("button", {
    name: "Zapisz PU",
  });
  expect(save.disabled).toBe(true);
  await user.click(screen.getByRole("button", { name: "PU od MG: Sali: −1" }));
  await user.click(save);
  expect(onSave).toHaveBeenCalledWith([["a", 1]]);
});
