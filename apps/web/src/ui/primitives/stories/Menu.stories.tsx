import type { Meta, StoryObj } from "@storybook/react-vite";
import { Copy, Download, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, Menu, MenuDivider, MenuItem, MenuLabel } from "../index";

const meta = { title: "Shared/Overlays/Menu" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ loading }: { loading?: boolean }) {
  const [opened, setOpened] = useState(true);
  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      trigger={<Button variant="light">Postać</Button>}
    >
      <MenuItem leftSection={<Download size={15} />} onSelect={() => {}}>
        Eksportuj
      </MenuItem>
      <MenuDivider />
      <MenuLabel>Więcej</MenuLabel>
      <MenuItem
        leftSection={<Copy size={15} />}
        disabled={loading}
        keepOpen
        onSelect={() => {}}
      >
        Powiel (menu zostaje otwarte)
      </MenuItem>
      <MenuItem
        tone="danger"
        leftSection={<Trash2 size={15} />}
        onSelect={() => {}}
      >
        Usuń
      </MenuItem>
    </Menu>
  );
}

export const Playground: Story = { render: () => <Demo /> };
export const DisabledItem: Story = { render: () => <Demo loading /> };
