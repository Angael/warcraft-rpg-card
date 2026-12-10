import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Dialog, Stack, Text } from "../index";

const meta = {
  title: "Shared/Overlays/Dialog",
  component: Dialog,
  args: {
    opened: false,
    onClose: () => {},
    title: "Rozliczenie PU",
    children: null,
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ lines, size }: { lines: number; size?: "sm" | "md" | "lg" }) {
  const [opened, setOpened] = useState(true);
  return (
    <>
      <Button onClick={() => setOpened(true)}>Otwórz okno</Button>
      <Dialog
        opened={opened}
        onClose={() => setOpened(false)}
        title="Rozliczenie PU"
        size={size}
      >
        <Stack gap={8}>
          {Array.from({ length: lines }, (_, i) => (
            <Text key={i} size="sm">
              Wiersz {i + 1}: treść okna, która przewija się wewnątrz.
            </Text>
          ))}
        </Stack>
      </Dialog>
    </>
  );
}

export const Short: Story = { render: () => <Demo lines={4} /> };
export const Large: Story = { render: () => <Demo lines={8} size="lg" /> };
export const Scrolling: Story = { render: () => <Demo lines={80} /> };
