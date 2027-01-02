// @vitest-environment happy-dom
/** The name written on the banner: when it is offered for saving and what is never lost. */
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { CampaignBanner } from "./CampaignBanner";

afterEach(cleanup);

const open = (onRename: (name: string) => Promise<boolean>) => {
  render(
    <CampaignBanner
      name="Stół"
      about="Prowadzisz tę kampanię"
      onRename={onRename}
    />,
  );
  return screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: "Nazwa kampanii",
  });
};
const saveButton = () => screen.queryByRole("button", { name: "Zapisz" });

it("offers saving only a changed name, and Escape brings the old one back", async () => {
  const onRename = vi.fn(async () => true);
  const user = userEvent.setup();
  const field = open(onRename);
  expect(saveButton()).toBeNull();
  await user.type(field, " pod Karazhanem");
  expect(saveButton()).not.toBeNull();
  await user.keyboard("{Escape}");
  expect(field.value).toBe("Stół");
  expect(saveButton()).toBeNull();
  await user.type(field, " II{Enter}");
  expect(onRename).toHaveBeenCalledExactlyOnceWith("Stół II");
});

it("never saves an empty name and keeps one that was not saved", async () => {
  const onRename = vi.fn(async () => false);
  const user = userEvent.setup();
  const field = open(onRename);
  await user.clear(field);
  await user.keyboard("{Enter}");
  expect(onRename).not.toHaveBeenCalled();
  await user.type(field, "Nowa{Enter}");
  expect(onRename).toHaveBeenCalledOnce();
  expect(field.value).toBe("Nowa");
});
