import { Button, Group, Stack, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ResponsiveDialog } from "./ResponsiveDialog";

const meta = {
  title: "Shared/Domain/ResponsiveDialog",
  component: ResponsiveDialog,
  args: {
    opened: true,
    onClose: () => {},
    title: "Usunąć postać?",
    size: "sm",
    children: null,
  },
} satisfies Meta<typeof ResponsiveDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Narrow the window below 992px to get the bottom sheet. */
export const Confirm: Story = {
  render: (args) => {
    const [opened, setOpened] = useState(args.opened);
    const close = () => setOpened(false);
    return (
      <>
        <Button onClick={() => setOpened(true)}>Otwórz okno</Button>
        <ResponsiveDialog {...args} opened={opened} onClose={close}>
          <Stack gap="md">
            <Text size="sm">Tej operacji nie można cofnąć.</Text>
            <Group justify="flex-end" gap="sm">
              <Button variant="default" onClick={close}>
                Anuluj
              </Button>
              <Button tone="danger" onClick={close}>
                Usuń
              </Button>
            </Group>
          </Stack>
        </ResponsiveDialog>
      </>
    );
  },
};
