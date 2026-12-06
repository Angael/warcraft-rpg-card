// @vitest-environment happy-dom
/** Mounts wiki routes with the real hooks and an injected handbook file loader. */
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
import { readContentFiles } from "../../../../packages/handbook/scripts/load-content.ts";
import WikiRoutes from "./WikiRoutes";
import {
  createContentFileHooks,
  createContentFileStore,
} from "./lib/contentFiles";
import { manifestIndex } from "./lib/manifest";

const injected = vi.hoisted(() => ({
  hooks: undefined as ReturnType<typeof createContentFileHooks> | undefined,
}));

vi.mock("./lib/contentFiles", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./lib/contentFiles")>()),
  useEntry: (id: string) => injected.hooks!.useEntry(id),
  useEntries: (ids: readonly string[]) => injected.hooks!.useEntries(ids),
}));

const content = new Map(
  readContentFiles().map(({ path, data }) => [path, data]),
);
const request = vi.fn(async (path: string) => content.get(path)!);
let root: Root;
let container: HTMLDivElement;
let navigate: NavigateFunction;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const matchMedia = window.matchMedia.bind(window);
  vi.spyOn(window, "matchMedia").mockImplementation((query) =>
    Object.defineProperty(matchMedia(query), "matches", { value: false }),
  );
  request.mockReset();
  injected.hooks = createContentFileHooks(
    createContentFileStore(manifestIndex, (path) =>
      content.has(path) ? () => request(path) : undefined,
    ),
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
])(
  "renders the narrow wiki route %s without content requests",
  async (path, title, row) => {
    await open(path);
    expect(container.querySelector("h1")?.textContent).toBe(title);
    expect(container.textContent).toContain(row);
    expect(request).not.toHaveBeenCalled();
  },
);

it.each([
  ["race:gnomy", "Gnomy", "Gnomy Gnomereganu", ["races/gnomy.json"]],
  ["class:wojownik", "Wojownik", "Rycerz", ["classes/wojownik.json"]],
  [
    "ability:ksiega_ognia:kula_ognia",
    "Kula Ognia",
    "Wystrzeliwujesz we wroga",
    ["schools/ksiega_ognia.json"],
  ],
  [
    "rule:rozwoj_postaci:poziom_postaci",
    "Poziom postaci",
    "Doświadczenie wymagane do awansu",
    ["rules.json", "tables.json"],
  ],
] as const)(
  "loads only the content for %s and its inline children",
  async (id, title, body, paths) => {
    await open(`/wpis/${encodeURIComponent(id)}`);
    expect(container.querySelector("h1")?.textContent).toBe(title);
    expect(container.textContent).toContain(body);
    expect(request.mock.calls.flat()).toEqual(paths);
  },
);

it("drops the old entry during navigation and ignores a file that resolves late", async () => {
  const delayed = "races/arakkoa.json";
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  request.mockImplementation(async (path) => {
    if (path === delayed) await gate;
    return content.get(path)!;
  });
  const title = () => container.querySelector("h1")?.textContent;
  await open("/wpis/race%3Agnomy");
  expect(title()).toBe("Gnomy");

  await act(async () => navigate("/wiki/wpis/race%3Aarakkoa"));
  expect(container.textContent).toContain("Wczytywanie podręcznika…");
  expect(title()).toBeUndefined();

  await act(async () =>
    navigate("/wiki/wpis/ability%3Aksiega_ognia%3Akula_ognia"),
  );
  expect(title()).toBe("Kula Ognia");

  await act(async () => release());
  expect(title()).toBe("Kula Ognia");
  expect(request.mock.calls.flat()).toEqual([
    "races/gnomy.json",
    delayed,
    "schools/ksiega_ognia.json",
  ]);
});
