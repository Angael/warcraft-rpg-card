import { Group, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotCounted } from "./NotCounted";

const meta = {
  title: "Shared/Domain/NotCounted",
  component: NotCounted,
  args: {
    notes: [
      {
        source: "Furia",
        note: "Tylko przeciw celowi, który zranił cię w tej turze.",
      },
      { source: "Krwawy szał", note: "1d4 do szansy: rzuć osobno i dodaj." },
    ],
  },
  parameters: { layout: "padded" },
} satisfies Meta<typeof NotCounted>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Hover the icon: the notes the app leaves to the table. */
export const BesideAValue: Story = {
  render: (args) => (
    <Group gap="xs">
      <Text weight="bold">62%</Text>
      <NotCounted {...args} />
    </Group>
  ),
};

export const Nothing: Story = { args: { notes: [] } };
