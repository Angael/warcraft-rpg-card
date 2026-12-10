import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus, Search, UserRound } from "lucide-react";
import { Button, Card } from "../primitives";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Shared/Composites/EmptyState",
  component: EmptyState,
  args: {
    icon: <UserRound size={28} />,
    title: "Nie masz jeszcze żadnej postaci",
    children: "Stwórz nową w kreatorze albo zaimportuj plik JSON.",
    framed: true,
    size: "md",
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithAction: Story = {
  args: {
    action: <Button leftSection={<Plus size={16} />}>Stwórz postać</Button>,
  },
};

export const InsideTile: Story = {
  render: () => (
    <Card>
      <EmptyState
        size="sm"
        icon={<Search size={36} strokeWidth={1.4} />}
        title="Brak wyników"
      >
        Spróbuj innej frazy albo wybierz dział z listy.
      </EmptyState>
    </Card>
  ),
};

export const Terse: Story = {
  render: () => <EmptyState>Brak przedmiotów.</EmptyState>,
};
