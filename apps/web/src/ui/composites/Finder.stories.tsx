import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListTree, Package, Shield, Sword, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Card, Select, Stack, Text, Title } from "../primitives";
import { EmptyState } from "./EmptyState";
import { Finder, type FinderGroup, FinderRow } from "./Finder";

type Item = { id: string; name: string; category: string; meta: string };

const ITEMS: Item[] = [
  ["Miecz krótki", "broń jednoręczna", "15 sz · 1 kg · 1k6"],
  ["Topór bojowy", "broń jednoręczna", "20 sz · 2 kg · 1k8"],
  ["Buzdygan", "broń jednoręczna", "12 sz · 2 kg · 1k6"],
  ["Miecz dwuręczny", "broń dwuręczna", "50 sz · 3 kg · 2k6"],
  ["Halabarda", "broń dwuręczna", "40 sz · 3 kg · 1k10"],
  ["Łuk długi", "broń zasięgowa", "50 sz · 1 kg · 1k8"],
  ["Kusza", "broń zasięgowa", "45 sz · 3 kg · 1k10"],
  ["Strzały (20)", "amunicja", "1 sz · 0,5 kg"],
  ["Kolczuga", "pancerz", "75 sz · 10 kg · KP 16"],
  ["Skórznia", "pancerz", "10 sz · 5 kg · KP 11"],
  ["Tarcza z dębu", "tarcza", "10 sz · 3 kg · +2 KP"],
  ["Lina konopna (15 m)", "ekwipunek", "1 sz · 5 kg"],
  ["Pochodnia", "ekwipunek", "1 md · 0,5 kg"],
  ["Racje podróżne", "żywność", "5 md · 1 kg"],
  ["Chleb krasnoludzki", "żywność", "2 md · 0,5 kg"],
  ["Sztabka mithrilu", "materiał", "200 sz · 1 kg"],
].map(([name, category, meta], i) => ({
  id: `item-${i}`,
  name: name!,
  category: category!,
  meta: meta!,
}));

const fold = (t: string) =>
  t
    .toLocaleLowerCase("pl")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/ł/g, "l");

function useDemo() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("");
  const [groupBy, setGroupBy] = useState("kategoria");
  const visible = ITEMS.filter(
    (i) =>
      (!cat || i.category === cat) &&
      (!query || fold(i.name).includes(fold(query.trim()))),
  );
  const groups = useMemo<FinderGroup<Item>[]>(() => {
    if (groupBy === "brak") return [{ key: "all", items: visible }];
    const map = new Map<string, Item[]>();
    for (const i of visible)
      map.set(i.category, [...(map.get(i.category) ?? []), i]);
    return [...map].map(([key, items]) => ({
      key,
      title: key,
      aside: items.length,
      items,
    }));
  }, [visible, groupBy]);
  const counts = new Map<string, number>();
  for (const i of ITEMS)
    counts.set(i.category, (counts.get(i.category) ?? 0) + 1);
  const filters = (
    <>
      <Select
        aria-label="Kategoria"
        leftSection="Kategoria:"
        size="sm"
        value={cat}
        active={Boolean(cat)}
        onChange={setCat}
        options={[
          { value: "", label: "Wszystkie", count: ITEMS.length },
          ...[...counts].map(([c, n]) => ({ value: c, label: c, count: n })),
        ]}
      />
      <Select
        aria-label="Grupuj"
        leftSection={<ListTree size={14} />}
        size="sm"
        value={groupBy}
        onChange={setGroupBy}
        options={[
          { value: "kategoria", label: "Kategoria" },
          { value: "brak", label: "Bez grupowania" },
        ]}
      />
    </>
  );
  const count =
    visible.length === ITEMS.length
      ? `${ITEMS.length}`
      : `${visible.length} z ${ITEMS.length}`;
  return { query, setQuery, visible, groups, filters, count };
}

const meta = {
  title: "Shared/Composites/Finder",
  component: Finder,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Finder>;
export default meta;
type Story = StoryObj<typeof meta>;

/** List + detail (≥1024px: sticky list beside the pane). ↑/↓ in the search box moves the selection. */
export const MasterDetail: Story = {
  args: {} as never,
  render: () => {
    const d = useDemo();
    const [selectedId, setSelectedId] = useState<string>();
    const selected = d.visible.find((i) => i.id === selectedId) ?? d.visible[0];
    return (
      <Finder
        title="Przedmioty"
        icon={<Package size={20} />}
        // No app top bar in Storybook: stick to the top edge.
        style={{ "--app-sticky-top": "16px" } as React.CSSProperties}
        count={d.count}
        query={d.query}
        onQueryChange={d.setQuery}
        searchLabel="Szukaj przedmiotów"
        placeholder="Szukaj: miecz, pancerz, racje…"
        filters={d.filters}
        groups={d.groups}
        getKey={(i) => i.id}
        selectedKey={selected?.id}
        onActiveChange={(i) => setSelectedId(i.id)}
        onActivate={(i) => setSelectedId(i.id)}
        renderItem={(i, option) => (
          <FinderRow
            {...option}
            onClick={() => setSelectedId(i.id)}
            title={i.name}
            meta={i.meta}
          />
        )}
        detail={
          selected ? (
            <Card padding="lg">
              <Stack gap="sm">
                <Text size="xs" weight="bold" color="success">
                  {selected.category}
                </Text>
                <Title order={2}>{selected.name}</Title>
                <Text color="muted">{selected.meta}</Text>
              </Stack>
            </Card>
          ) : (
            <EmptyState>Wybierz przedmiot z listy.</EmptyState>
          )
        }
      />
    );
  },
};

/** List only (phones, or pages where a row opens its own page). Enter "opens" the active row. */
export const ListOnly: Story = {
  args: {} as never,
  render: () => {
    const d = useDemo();
    const [opened, setOpened] = useState<string>();
    return (
      <div style={{ maxWidth: 480 }}>
        <Finder
          title="Przedmioty"
          count={d.count}
          query={d.query}
          onQueryChange={d.setQuery}
          searchLabel="Szukaj przedmiotów"
          placeholder="Szukaj…"
          filters={d.filters}
          groups={d.groups}
          getKey={(i) => i.id}
          onActivate={(i) => setOpened(i.name)}
          renderItem={(i, option) => (
            <FinderRow
              {...option}
              component="a"
              href={`#${i.id}`}
              title={i.name}
              meta={i.meta}
              trailing={`s. ${12 + Number(i.id.slice(5))}`}
            />
          )}
        />
        {opened ? (
          <Text size="sm" color="muted">
            Otwarto: {opened}
          </Text>
        ) : null}
      </div>
    );
  },
};

/** Two-level grouping: level-2 groups render as dashed sub-headings; `leading` puts an emblem before a title; `searchAside` holds the main scope. */
export const NestedGroups: Story = {
  args: {} as never,
  render: () => {
    const [query, setQuery] = useState("");
    const [kind, setKind] = useState("");
    const weapons = ITEMS.filter((i) => i.category.startsWith("broń"));
    const armor = ITEMS.filter(
      (i) => i.category === "pancerz" || i.category === "tarcza",
    );
    const groups: FinderGroup<Item>[] = [
      {
        key: "w",
        title: "Broń",
        leading: <Sword />,
        aside: weapons.length,
        items: [],
      },
      ...["broń jednoręczna", "broń dwuręczna", "broń zasięgowa"].map((c) => ({
        key: c,
        title: c,
        level: 2 as const,
        items: weapons.filter(
          (i) => i.category === c && fold(i.name).includes(fold(query)),
        ),
      })),
      {
        key: "a",
        title: "Pancerze i tarcze",
        leading: <Shield />,
        note: "KP z pancerza i tarczy sumuje się.",
        items: armor.filter((i) => fold(i.name).includes(fold(query))),
      },
    ];
    return (
      <div style={{ maxWidth: 480 }}>
        <Finder
          title="Arsenał"
          searchAside={
            <Select
              aria-label="Rodzaj"
              style={{ width: "9rem" }}
              value={kind}
              active={Boolean(kind)}
              onChange={setKind}
              options={[
                { value: "", label: "Wszystkie" },
                { value: "w", label: "Broń" },
                { value: "a", label: "Pancerze" },
              ]}
            />
          }
          query={query}
          onQueryChange={setQuery}
          searchLabel="Szukaj"
          groups={groups.filter(
            (g) => !kind || (g.key === "a") === (kind === "a"),
          )}
          getKey={(i) => i.id}
          renderItem={(i, option) => (
            <FinderRow {...option} title={i.name} meta={i.meta} />
          )}
        />
      </div>
    );
  },
};

type Race = { id: string; name: string; meta: string; src?: string };
const RACES: Race[] = [
  ["aqir", "Aqir", "Neutralne"],
  ["arakkoa", "Arakkoa", "Neutralne"],
  ["centaury", "Centaury", "Neutralne · duży [2,0-2,6 m]"],
  ["eteryczni", "Eteryczni", "Neutralne · średni [1,9-2,8 m]"],
  ["furbolgi", "Furbolgi", "Neutralne, Przymierze · duży [2,3-3,0 m]"],
  ["gnolle", "Gnolle", "Neutralne · średni [1,4-1,7 m]"],
  ["gnomy", "Gnomy", "mały [0,7-0,9 m]"],
  ["", "Bez ilustracji", "placeholder z ikoną"],
].map(([id, name, meta], i) => ({
  id: id || `none-${i}`,
  name: name!,
  meta: meta!,
  src: id ? `/wiki/images/race/${id}.avif` : undefined,
}));

function useRaces() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(RACES[0]!.id);
  const items = RACES.filter((r) => fold(r.name).includes(fold(query.trim())));
  return { query, setQuery, selectedId, setSelectedId, items };
}
const picture = (r: Race, iconSize: number) =>
  r.src ? (
    <img src={r.src} alt="" loading="lazy" decoding="async" />
  ) : (
    <Users size={iconSize} />
  );

/**
 * `layout="gallery"` + `variant="card"`: for kinds whose art is the point (races, classes, creatures).
 * ↑/↓ move to the card above/below, ←/→ step through cards when the caret is at that end of the search text.
 */
export const Gallery: Story = {
  args: {} as never,
  render: () => {
    const d = useRaces();
    return (
      <div style={{ maxWidth: 420 }}>
        <Finder
          title="Rasy"
          icon={<Users size={20} />}
          layout="gallery"
          query={d.query}
          onQueryChange={d.setQuery}
          searchLabel="Szukaj rasy"
          placeholder="Szukaj rasy…"
          groups={[{ key: "all", items: d.items }]}
          getKey={(r) => r.id}
          selectedKey={d.selectedId}
          onActiveChange={(r) => d.setSelectedId(r.id)}
          selectInPlace
          renderItem={(r, option) => (
            <FinderRow
              {...option}
              variant="card"
              leading={picture(r, 36)}
              title={r.name}
              meta={r.meta}
            />
          )}
        />
      </div>
    );
  },
};

/** `layout="tiles"` + `variant="tile"`: small picture cards with only the name, for scanning many entries. */
export const Tiles: Story = {
  args: {} as never,
  render: () => {
    const d = useRaces();
    return (
      <div style={{ maxWidth: 420 }}>
        <Finder
          title="Rasy"
          icon={<Users size={20} />}
          layout="tiles"
          query={d.query}
          onQueryChange={d.setQuery}
          searchLabel="Szukaj rasy"
          placeholder="Szukaj rasy…"
          groups={[{ key: "all", items: d.items }]}
          getKey={(r) => r.id}
          selectedKey={d.selectedId}
          onActiveChange={(r) => d.setSelectedId(r.id)}
          selectInPlace
          renderItem={(r, option) => (
            <FinderRow
              {...option}
              variant="tile"
              leading={picture(r, 28)}
              title={r.name}
              meta={r.meta}
            />
          )}
        />
      </div>
    );
  },
};

/** `variant="media"`: a 44px picture and a two-line meta, for kinds where most entries have one (origins). */
export const MediaRows: Story = {
  args: {} as never,
  render: () => {
    const d = useRaces();
    return (
      <div style={{ maxWidth: 420 }}>
        <Finder
          title="Pochodzenia"
          query={d.query}
          onQueryChange={d.setQuery}
          searchLabel="Szukaj"
          groups={[{ key: "all", title: "Rasy", items: d.items }]}
          getKey={(r) => r.id}
          selectedKey={d.selectedId}
          onActiveChange={(r) => d.setSelectedId(r.id)}
          selectInPlace
          renderItem={(r, option) => (
            <FinderRow
              {...option}
              variant="media"
              leading={picture(r, 20)}
              title={r.name}
              meta={`${r.meta}. Dłuższy opis pochodzenia zawija się do dwóch linii i kończy wielokropkiem, gdy jest za długi.`}
            />
          )}
        />
      </div>
    );
  },
};

export const NoResults: Story = {
  args: {} as never,
  render: () => (
    <div style={{ maxWidth: 480 }}>
      <Finder
        title="Przedmioty"
        count="0 z 16"
        query="smoczy miecz"
        onQueryChange={() => {}}
        searchLabel="Szukaj"
        groups={[]}
        getKey={(i: Item) => i.id}
        renderItem={(i, option) => <FinderRow {...option} title={i.name} />}
      />
    </div>
  ),
};
