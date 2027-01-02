import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Popover, Stack, Text, TextInput } from "../index";

const meta = {
  title: "Shared/Overlays/Popover",
  component: Popover,
  args: {
    title: "Walka Wręcz",
    aside: <b>41</b>,
    trigger: <Button variant="light">Edytuj</Button>,
    children: <Text>Krótki edytor jednej rzeczy.</Text>,
  },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** `focusField` starts in the first field; a function child gets `close`. */
export const Form: Story = {
  args: {
    title: "Obraz postaci",
    aside: undefined,
    focusField: true,
    children: (close) => (
      <Stack gap="sm">
        <TextInput label="Link do obrazu" placeholder="https://..." />
        <Button onClick={close}>Zapisz</Button>
      </Stack>
    ),
  },
};

/** `header`: a field leads the panel, the title only names it. */
export const FieldInHeader: Story = {
  args: {
    title: "Szukaj",
    aside: undefined,
    header: <TextInput aria-label="Szukaj" size="sm" />,
  },
};
