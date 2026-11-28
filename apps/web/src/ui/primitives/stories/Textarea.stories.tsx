import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SimpleGrid, Textarea } from "../index";

const meta = {
  title: "Primitives/Textarea",
  component: Textarea,
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

function Controlled(props: React.ComponentProps<typeof Textarea>) {
  const [value, setValue] = useState(props.defaultValue?.toString() ?? "");
  return (
    <Textarea
      {...props}
      defaultValue={undefined}
      value={value}
      onChange={(e) => setValue(e.currentTarget.value)}
    />
  );
}

export const AutoGrow: Story = {
  render: () => (
    <SimpleGrid minColWidth={260}>
      <Controlled label="Empty, minRows 3" placeholder="Type to grow…" />
      <Controlled
        label="maxRows 6 then scrolls"
        description="Grows with content via field-sizing: content."
        maxRows={6}
        defaultValue={"Line\n".repeat(10)}
      />
      <Controlled label="Disabled" disabled defaultValue="Read only" />
    </SimpleGrid>
  ),
};
