// @vitest-environment happy-dom
/** The "new version" banner: shown after a newer build is deployed, can be put off, reloads on OK. */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { mockApi, openApp, seedSave } from "@/test/renderApp";
import { act, screen, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";

const OK = "OK, odśwież";
const findStats = () =>
  screen.findAllByText("Cechy", { selector: "h1, h2, h3, h4" });
const pass = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

it("offers a reload when a new version is deployed", async () => {
  // setTimeout stays real: Testing Library and lazy routes wait with it.
  vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "Date"] });
  const reload = vi
    .spyOn(window.location, "reload")
    .mockImplementation(() => {});
  let build = "a";
  mockApi((path) =>
    path === "/"
      ? new Response(
          `<script type="module" src="/assets/index-${build}.js"></script>`,
          { headers: { "Content-Type": "text/html" } },
        )
      : undefined,
  );
  seedSave(sali);
  const user = await openApp("/stats");
  await findStats();
  expect(screen.queryByText(OK)).toBeNull();

  await pass(5 * 60_000 + 1_000);
  await screen.findByRole("button", { name: OK });
  await user.click(screen.getByText("Później"));
  expect(screen.queryByText(OK)).toBeNull();

  // An even newer build, noticed on return to the window.
  build = "b";
  await pass(60_000 + 1_000);
  expect(screen.queryByText(OK)).toBeNull();
  act(() => {
    window.dispatchEvent(new Event("focus"));
  });
  const ok = await screen.findByRole("button", { name: OK });
  expect(reload).not.toHaveBeenCalled();

  await user.click(ok);
  await waitFor(() => expect(reload).toHaveBeenCalledTimes(1));

  await openApp("/stats");
  await findStats();
  expect(screen.queryByText(OK)).toBeNull();
  expect(reload).toHaveBeenCalledTimes(1);
});
