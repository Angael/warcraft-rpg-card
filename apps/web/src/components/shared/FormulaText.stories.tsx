import { resolveFormulas } from "@/lib/formula";
import { Stack, Text, Tooltip } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormulaBreakdown, FormulaText } from "./FormulaText";

const values = {
  STR: 52,
  AGY: 38,
  INT: 31,
  SPT: 45,
  CHA: 40,
  PER: 38,
  SM: 10,
  UM: 42.5,
};

const meta = {
  title: "Shared/Domain/FormulaText",
  component: FormulaText,
  args: {
    text: "Zadaje 1d8+1/20 SPT obrażeń [Moc Święta]. Zasięg: 5+1/20 SPT m. Wartość pancerza: 1/20 CHA.",
    values,
  },
  parameters: { layout: "padded" },
} satisfies Meta<typeof FormulaText>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Hover an orange number to see the calculation. */
export const Prose: Story = {};

export const Standalone: Story = {
  args: { text: "UM + 10", standalone: true },
};

/** An ability card's "Szansa:" line with a book-wide talent bonus (hover the number). */
export const ChanceBonus: Story = {
  args: {
    text: "Typ: natychmiastowe\nKoszt: 1 Energii\nSzansa: UM + 10",
    chanceBonuses: [{ label: "Talent: Wielki Uzdrowiciel", amount: 5 }],
  },
  render: (args) => (
    <Text as="p" style={{ whiteSpace: "pre-wrap" }}>
      <FormulaText {...args} />
    </Text>
  ),
};

export const WithoutCharacter: Story = {
  args: { values: null },
};

const breakdown = (t: string) => {
  const seg = resolveFormulas(t, values, true).find(
    (x) => x.type === "formula",
  );
  return seg?.type === "formula" ? <FormulaBreakdown segment={seg} /> : null;
};

const chanceBreakdown = (t: string) => {
  const seg = resolveFormulas(t, values, false, [
    { label: "Talent: Zabójca Cieni", amount: 5 },
  ]).find((x) => x.type === "formula");
  return seg?.type === "formula" ? <FormulaBreakdown segment={seg} /> : null;
};

/** Tooltip bodies, rendered inline. */
export const Breakdowns: Story = {
  render: () => (
    <Stack gap="lg" style={{ maxWidth: 280 }}>
      {[
        "1/20 STR",
        "1d8 + 1/10 INT + 2",
        "UM - 5",
        "1d6+1/15 SPT-1/20 AGY",
      ].map((t) => (
        <Stack key={t} gap="xs">
          <Text size="sm" color="muted">
            {t}
          </Text>
          {breakdown(t)}
        </Stack>
      ))}
      <Stack gap="xs">
        <Text size="sm" color="muted">
          Szansa: Ukrycie + 10 (talent +5)
        </Text>
        {chanceBreakdown("Szansa: Ukrycie + 10")}
      </Stack>
    </Stack>
  ),
};

/** The formula lies on a slip above the card: a short one, a long one that wraps, words, and one opening downwards. */
export const Tooltips: Story = {
  render: () => (
    <Stack gap="xl" style={{ paddingTop: 200, paddingBottom: 260, gap: 260 }}>
      <Stack
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          rowGap: 240,
        }}
      >
        {[
          "3+1/20 CHA",
          "1d8+1/10 INT+1/15 SPT-1/20 AGY+1/10 STR+4",
          "UM - 5",
        ].map((t) => (
          <span key={t}>
            <Tooltip open content={breakdown(t)}>
              <Text as="span">{t}</Text>
            </Tooltip>
          </span>
        ))}
      </Stack>
      <span>
        <Tooltip open placement="bottom" content={breakdown("5+1/15 STR")}>
          <Text as="span">Pod spodem</Text>
        </Tooltip>
      </span>
    </Stack>
  ),
};
