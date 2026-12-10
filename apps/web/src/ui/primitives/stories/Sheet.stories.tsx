import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Sheet, Stack, Text } from "../index";

const meta = {
  title: "Shared/Overlays/Sheet",
  component: Sheet,
  args: {
    opened: false,
    onClose: () => {},
    title: "Zasoby i notatki",
    children: null,
  },
  parameters: { viewport: { defaultViewport: "mobile1" } },
} satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ lines }: { lines: number }) {
  const [opened, setOpened] = useState(true);
  return (
    <>
      <Button onClick={() => setOpened(true)}>Otwórz panel</Button>
      <Sheet
        opened={opened}
        onClose={() => setOpened(false)}
        title="Zasoby i notatki"
      >
        <Stack gap={8}>
          {Array.from({ length: lines }, (_, i) => (
            <Text key={i} size="sm">
              Wiersz {i + 1}: treść panelu, która przewija się wewnątrz arkusza.
            </Text>
          ))}
        </Stack>
      </Sheet>
    </>
  );
}

export const Short: Story = { render: () => <Demo lines={4} /> };
export const Scrolling: Story = { render: () => <Demo lines={60} /> };
