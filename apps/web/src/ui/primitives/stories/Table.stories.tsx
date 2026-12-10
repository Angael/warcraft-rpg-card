import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack, Table, Text } from "../index";

const COLUMNS = ["Broń", "Obrażenia", "Zasięg", "Waga", "Cechy"] as const;
const ROWS = [
  ["Miecz krótki", "1k6", "1", "1,5", "Szybka"],
  ["Topór bojowy", "1k10", "1", "3", "Druzgocząca, dwuręczna"],
  ["Łuk długi", "1k8", "30", "1", "Dystansowa, wymaga strzał"],
  ["Sztylet", "1k4", "1", "0,5", "Rzucana, ukrywalna"],
  ["Młot wojenny", "1k12", "1", "5", "Ciężka, ogłuszająca"],
];
const NUMERIC = new Set([2, 3]);

function Rows({ count = ROWS.length }: { count?: number }) {
  return (
    <>
      <thead>
        <tr>
          {COLUMNS.map((c, i) => (
            <th key={c} data-align={NUMERIC.has(i) ? "end" : undefined}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: count }, (_, i) => ROWS[i % ROWS.length]).map(
          (r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td
                  key={j}
                  data-label={COLUMNS[j]}
                  data-primary={j === 0 || undefined}
                  data-align={NUMERIC.has(j) ? "end" : undefined}
                >
                  {j === 0 ? <strong>{cell}</strong> : cell}
                </td>
              ))}
            </tr>
          ),
        )}
      </tbody>
    </>
  );
}

const meta = {
  title: "Shared/Primitives/Table",
  component: Table,
  args: {
    striped: true,
    highlightOnHover: true,
    framed: true,
    density: "normal",
    stackOnNarrow: false,
  },
  argTypes: {
    density: { control: "inline-radio", options: ["normal", "compact"] },
  },
  render: (args) => (
    <Table {...args}>
      <Rows />
    </Table>
  ),
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ScrollWithStickyHeader: Story = {
  render: () => (
    <Table maxHeight={260} footer="… i 40 wierszy więcej">
      <Rows count={14} />
    </Table>
  ),
};

export const StackOnNarrow: Story = {
  render: () => (
    <Stack gap="xs" style={{ maxWidth: 420 }}>
      <Text size="sm" color="muted">
        Below 560px of container width each row becomes a card; cells are
        labelled from `data-label`, `data-primary` is the card heading.
      </Text>
      <Table stackOnNarrow>
        <Rows />
      </Table>
    </Stack>
  ),
};
