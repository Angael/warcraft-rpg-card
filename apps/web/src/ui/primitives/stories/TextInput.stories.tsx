import type { Meta, StoryObj } from "@storybook/react-vite";
import { Search } from "lucide-react";
import { useState } from "react";
import { SimpleGrid, TextInput } from "../index";

const meta = {
  title: "Shared/Primitives/TextInput",
  component: TextInput,
  args: { placeholder: "Szukaj…", size: "md" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof TextInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => {
    const [v, setV] = useState("");
    return (
      <SimpleGrid minColWidth={240}>
        <TextInput label="Imię" placeholder="Thrall" />
        <TextInput
          type="search"
          aria-label="Szukaj"
          placeholder="Szukaj: miecz, pancerz…"
          leftSection={<Search size={16} />}
          value={v}
          onChange={(e) => setV(e.currentTarget.value)}
        />
        <TextInput
          size="sm"
          label="Small"
          description="Pomocniczy opis pola."
          placeholder="sm"
        />
        <TextInput label="Disabled" disabled defaultValue="Tylko do odczytu" />
      </SimpleGrid>
    );
  },
};
