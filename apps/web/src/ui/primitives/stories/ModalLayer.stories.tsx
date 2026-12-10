import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Card, ModalLayer, TextInput } from "../index";

const meta = { title: "Shared/Overlays/ModalLayer" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [opened, setOpened] = useState(true);
  return (
    <>
      <Button onClick={() => setOpened(true)}>Otwórz</Button>
      <ModalLayer
        opened={opened}
        onClose={() => setOpened(false)}
        aria-label="Szukaj"
      >
        <Card surface="float" style={{ maxWidth: 480, margin: "10vh auto" }}>
          <TextInput aria-label="Szukaj" placeholder="Własna rama, bez ✕" />
        </Card>
      </ModalLayer>
    </>
  );
}

export const CustomFrame: Story = { render: () => <Demo /> };
