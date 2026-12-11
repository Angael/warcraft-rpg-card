import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Card, SimpleGrid, Textarea } from "../index";

const meta = {
  title: "Shared/Primitives/Textarea",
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

/** In-place editing: the field takes the type of the text around it. */
export const Plain: Story = {
  render: () => (
    <Card surface="inset" style={{ maxWidth: 360 }}>
      <Controlled
        variant="plain"
        aria-label="Note"
        minRows={1}
        defaultValue="Edited in place, no frame of its own."
      />
    </Card>
  ),
};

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
