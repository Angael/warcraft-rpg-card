import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Select, type SelectOption, SimpleGrid } from "../index";

const CATEGORIES: SelectOption[] = [
  { value: "", label: "Wszystkie", count: 129 },
  { value: "jedn", label: "broń jednoręczna", count: 5, group: "Broń" },
  { value: "dwu", label: "broń dwuręczna", count: 5, group: "Broń" },
  { value: "ammo", label: "amunicja", count: 4, group: "Broń" },
  { value: "plyt", label: "pancerz płytowy", count: 4, group: "Pancerze" },
  { value: "lekki", label: "pancerz lekki", count: 4, group: "Pancerze" },
  { value: "food", label: "żywność", count: 16 },
];

const meta = {
  title: "Shared/Primitives/Select",
  component: Select,
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo(
  props: Omit<React.ComponentProps<typeof Select>, "value" | "onChange">,
) {
  const [value, setValue] = useState(props.options[0]?.value ?? "");
  return (
    <Select
      {...props}
      value={value}
      onChange={setValue}
      active={props.leftSection ? value !== "" : undefined}
    />
  );
}

export const Variants: Story = {
  args: { options: CATEGORIES, value: "", onChange: () => {} },
  render: () => (
    <SimpleGrid minColWidth={240}>
      <Demo label="Kategoria" options={CATEGORIES} />
      <Demo
        aria-label="Kategoria"
        leftSection="Kategoria:"
        size="sm"
        options={CATEGORIES}
      />
      <Demo label="Disabled" disabled options={CATEGORIES} />
      <Demo aria-label="Kategoria" variant="chip" options={CATEGORIES} />
      <Demo
        aria-label="Kategoria"
        variant="chip"
        tone="warning"
        options={CATEGORIES}
      />
    </SimpleGrid>
  ),
};
