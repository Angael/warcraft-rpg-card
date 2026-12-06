// @vitest-environment happy-dom
/** Mounts wiki routes on the eager handbook data and checks what each page shows. */
import { act } from "react";
import { type Root, createRoot } from "react-dom/client";
import {
  MemoryRouter,
  type NavigateFunction,
  Route,
  Routes,
  useNavigate,
} from "react-router";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import WikiRoutes from "./WikiRoutes";

let root: Root;
let container: HTMLDivElement;
let navigate: NavigateFunction;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const matchMedia = window.matchMedia.bind(window);
  vi.spyOn(window, "matchMedia").mockImplementation((query) =>
    Object.defineProperty(matchMedia(query), "matches", { value: false }),
  );
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function TestWiki() {
  navigate = useNavigate();
  return <WikiRoutes />;
}

async function open(path: string) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[`/wiki${path}`]}>
        <Routes>
          <Route path="/wiki/*" element={<TestWiki />} />
        </Routes>
      </MemoryRouter>,
    );
  });
}

it.each([
  ["/", "Warcraft RPG 10.1", "Gnomy"],
  ["/rasy", "Rasy", "Aqir"],
  ["/poziomy-sciezek", "Poziomy ścieżek", "Rycerz · Poziom 1"],
])("renders the narrow wiki route %s", async (path, title, row) => {
  await open(path);
  expect(container.querySelector("h1")?.textContent).toBe(title);
  expect(container.textContent).toContain(row);
});

it.each([
  ["race:gnomy", "Gnomy", "Gnomy Gnomereganu"],
  ["class:wojownik", "Wojownik", "Rycerz"],
  ["ability:ksiega_ognia:kula_ognia", "Kula Ognia", "Wystrzeliwujesz we wroga"],
  [
    "rule:rozwoj_postaci:poziom_postaci",
    "Poziom postaci",
    "Doświadczenie wymagane do awansu",
  ],
] as const)("renders %s with its inline children", async (id, title, body) => {
  await open(`/wpis/${encodeURIComponent(id)}`);
  expect(container.querySelector("h1")?.textContent).toBe(title);
  expect(container.textContent).toContain(body);
});

it("swaps the entry on navigation", async () => {
  const title = () => container.querySelector("h1")?.textContent;
  await open("/wpis/race%3Agnomy");
  expect(title()).toBe("Gnomy");
  await act(async () => navigate("/wiki/wpis/race%3Aarakkoa"));
  expect(title()).toBe("Arakkoa");
  await act(async () =>
    navigate("/wiki/wpis/ability%3Aksiega_ognia%3Akula_ognia"),
  );
  expect(title()).toBe("Kula Ognia");
});

it("shows not found for an unknown entry", async () => {
  await open("/wpis/race%3Anieznana");
  expect(container.textContent).toContain("Nie znaleziono");
});
