// @vitest-environment happy-dom
/** Health below zero is stepped in the sidebar, down to the death threshold and no further. */
import zhaara from "@/domain/save/__fixtures__/v2-saves/zhaara.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";

it("stops at the death threshold", async () => {
  seedSave({ ...zhaara, resources: { ...zhaara.resources, health: -25 } });
  const user = await openApp("/info");
  const health =
    await screen.findByLabelText<HTMLInputElement>("Ujemne Zdrowie");
  const down = screen.getByLabelText<HTMLButtonElement>("Ujemne Zdrowie: −1");
  expect(health.value).toBe("-25");
  await user.click(down);
  await waitFor(() => expect(health.value).toBe("-26"));
  expect(down.disabled).toBe(true);
});
