// @vitest-environment happy-dom
/** Mounts wiki routes on the eager handbook data and checks what each page shows. */
import { fireEvent, within } from "@testing-library/react";
import { Profiler, act } from "react";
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
/** Desktop layout (finder with the entry pane); phone by default. */
let wide: boolean;

beforeEach(() => {
  wide = false;
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const matchMedia = window.matchMedia.bind(window);
  vi.spyOn(window, "matchMedia").mockImplementation((query) =>
    Object.defineProperty(matchMedia(query), "matches", { value: wide }),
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

async function open(path: string, onRender = () => {}) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[`/wiki${path}`]}>
        <Routes>
          <Route
            path="/wiki/*"
            element={
              <Profiler id="wiki" onRender={onRender}>
                <TestWiki />
              </Profiler>
            }
          />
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

const openEntry = (id: string) => open(`/wpis/${encodeURIComponent(id)}`);
const page = () => within(container);
const heading = (name: string) => page().queryByRole("heading", { name });

it("home links the handbook entries and lists the ability schools", async () => {
  await open("/");
  expect(heading("Księgi zdolności")).not.toBeNull();
  expect(page().getByRole("link", { name: "Gnomy" })).toBeTruthy();
});

it("a race shows its abilities and links its origins", async () => {
  await openEntry("race:gnomy");
  expect(heading("Dzieci Tytanów")).not.toBeNull();
  expect(page().getByRole("link", { name: "Gnomy Gnomereganu" })).toBeTruthy();
  expect(
    page().getByText(/Zwiększa Współczynnik Doświadczenia o 10%/i),
  ).toBeTruthy();
});

it("an ability links its school", async () => {
  await openEntry("ability:ksiega_ognia:kula_ognia");
  expect(
    page().getAllByRole("link", { name: "Księga Ognia" }).length,
  ).toBeGreaterThan(0);
});

it.each([
  ["class:druid", "na poziomach 5, 10, 15, 20 i 25"],
  ["classPath:druid:grzybomanta", "na poziomach 5, 10, 15 i 20"],
])("%s says at which levels it gives talents", async (id, label) => {
  await openEntry(id);
  expect(page().getByText(label)).toBeTruthy();
  expect(page().queryByText(/progów talentów/)).toBeNull();
});

it("path levels are listed as links", async () => {
  await open("/poziomy-sciezek");
  expect(page().getByRole("link", { name: "Rycerz · Poziom 1" })).toBeTruthy();
});

it("a rule shows its inline table under a heading", async () => {
  await openEntry("rule:rozwoj_postaci:poziom_postaci");
  expect(heading("Doświadczenie wymagane do awansu")).not.toBeNull();
});

it.each([
  ["desktop", true],
  ["phone", false],
])("race finder on %s: entry pane is %s", async (_, isWide) => {
  wide = isWide;
  await open("/rasy");
  expect(heading("Rasy")).not.toBeNull();
  expect(page().getByRole("option", { name: /^Aqir/ })).toBeTruthy();
  expect(heading("Aqir") !== null).toBe(isWide);
  expect(
    page().queryByText(/Aqir to zdecydowanie jedna z najstarszych ras/) !==
      null,
  ).toBe(isWide);
});

it("keeps an entry visible through every render when switching finder rows", async () => {
  wide = true;
  const titles: string[] = [];
  await open("/rasy", () => {
    titles.push(
      container.querySelector("article h1, article h2")?.textContent ?? "",
    );
  });
  await act(async () =>
    page()
      .getByRole("option", { name: /^Gnomy\b/ })
      .click(),
  );
  expect(titles[0]).toBe("Aqir");
  expect(titles.at(-1)).toBe("Gnomy");
  expect(new Set(titles)).toEqual(new Set(["Aqir", "Gnomy"]));
});

it.each([
  ["desktop", true],
  ["phone", false],
])("?q= filters races by full text on %s", async (_, isWide) => {
  wide = isWide;
  await open(`/rasy?q=${encodeURIComponent("placówkami")}`);
  expect(page().queryByRole("option", { name: /^Aqir/ })).toBeNull();
  expect(page().getByRole("option", { name: /^Gnomy\b/ })).toBeTruthy();
  expect(heading("Gnomy") !== null).toBe(isWide);
});

it("a picture list switches its view and remembers it per kind", async () => {
  window.localStorage.clear();
  const view = (name: string) =>
    page().getByRole<HTMLInputElement>("radio", { name });
  await open("/istoty");
  expect(view("Duże").checked).toBe(true);
  await act(async () => view("Lista").click());
  expect(page().getByRole("listbox").dataset.layout).toBe("list");

  await act(async () => navigate("/wiki/rasy"));
  expect(view("Duże").checked).toBe(true);
  await act(async () => navigate("/wiki/istoty"));
  expect(view("Lista").checked).toBe(true);
});

it("mounts are compared in one table that sorts by a column", async () => {
  await open("/wierzchowce");
  const page = within(container);
  const names = () =>
    page
      .getAllByRole("rowheader")
      .map((cell) => cell.querySelector("b")?.textContent)
      .filter(Boolean);
  expect(names()).toHaveLength(15);
  expect(names()[0]).toBe("Osiodłany Szczurek");
  const sort = page.getByRole("button", { name: "Sortuj: Życie" });
  await act(async () => sort.click());
  expect(names()[0]).toBe("Wyszkolony Elekk");
  await act(async () => sort.click());
  expect(names()[0]).toBe("Osiodłany Szczurek");
});

it("the mount supplement gathers its rules and stat blocks", async () => {
  await openEntry("rule:suplement_wierzchowcow");
  expect(heading("Zasady walki na wierzchowcu 8")).not.toBeNull();
  expect(heading("Zasady walki na zwierzęcym towarzyszu 4")).not.toBeNull();
  expect(page().getByRole("link", { name: /Koń bitewny/ })).toBeTruthy();
});

it("old links to the mounted combat heading open the supplement", async () => {
  await openEntry("rule:zasady_walki_na_wierzchowcu");
  expect(heading("Suplement wierzchowców")).not.toBeNull();
});

it("a table links its items", async () => {
  await openEntry("table:bronie_jednoreczne");
  expect(heading("Bronie Jednoręczne")).not.toBeNull();
  expect(
    page()
      .getByRole("link", { name: "Miecz Jednoręczny" })
      .getAttribute("href"),
  ).toMatch(/\/wpis\/item%3A/);
});

it("a school shows recipe cards from crafting", async () => {
  await openEntry("abilitySchool:ksiega_tajemnic_alchemicznych_krag_i");
  expect(heading("Księga Tajemnic Alchemicznych — Krąg I")).not.toBeNull();
  const card = container.querySelector<HTMLElement>(
    '[id="recipe:mikstura_prawdziwego_spokoju"]',
  );
  if (!card) throw new Error("Recipe card missing");
  expect(
    within(card).getByRole("link", { name: "Mikstura Prawdziwego Spokoju" }),
  ).toBeTruthy();
});

it("the map opens a linked place and searches for another", async () => {
  await open("/mapa?miejsce=gilneas");
  expect(
    await page().findByRole("heading", { name: "Gilneas" }),
  ).not.toBeNull();
  const search = page().getByRole("combobox", { name: "Szukaj na mapie" });
  await act(async () => {
    fireEvent.focus(search);
    fireEvent.change(search, { target: { value: "orgr" } });
  });
  expect(page().getByRole("option", { name: /^Orgrimmar/ })).toBeTruthy();
  await act(async () => fireEvent.keyDown(search, { key: "Enter" }));
  expect(page().queryByRole("listbox")).toBeNull();
  expect(heading("Orgrimmar")).not.toBeNull();
  expect(page().getByRole("link", { name: /Hordy/ })).toBeTruthy();
});
