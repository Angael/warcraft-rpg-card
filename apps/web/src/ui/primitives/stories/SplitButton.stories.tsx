import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileText, FolderPlus, ImagePlus, NotebookText } from "lucide-react";
import { MenuItem, SplitButton } from "../index";

const meta = { title: "Primitives/SplitButton" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => {};

export const MainSideAndMenu: Story = {
  render: () => (
    <SplitButton
      actions={[
        {
          label: "Nowa notatka",
          icon: <NotebookText size={16} />,
          onClick: noop,
        },
        { label: "Nowy folder", icon: <FolderPlus size={16} />, onClick: noop },
      ]}
      menuLabel="Dodaj plik"
      menu={
        <>
          <MenuItem leftSection={<ImagePlus size={16} />} onSelect={noop}>
            Obrazek
          </MenuItem>
          <MenuItem leftSection={<FileText size={16} />} onSelect={noop}>
            PDF / plik
          </MenuItem>
        </>
      }
    />
  ),
};

/** Where room is short, a side action shows only its icon. */
export const IconSide: Story = {
  render: () => (
    <SplitButton
      actions={[
        {
          label: "Nowa notatka",
          icon: <NotebookText size={16} />,
          onClick: noop,
        },
        {
          label: "Nowy folder",
          icon: <FolderPlus size={16} />,
          iconOnly: true,
          onClick: noop,
        },
      ]}
      menu={
        <MenuItem leftSection={<ImagePlus size={16} />} onSelect={noop}>
          Obrazek
        </MenuItem>
      }
    />
  ),
};

export const MainOnly: Story = {
  render: () => <SplitButton actions={[{ label: "Zapisz", onClick: noop }]} />,
};

/** Its work is going on. */
export const Busy: Story = {
  render: () => (
    <SplitButton
      busy
      actions={[
        { label: "Losuj", onClick: noop },
        { label: "Po cichu", onClick: noop },
      ]}
    />
  ),
};

/** Beside another main button. */
export const Quiet: Story = {
  render: () => (
    <SplitButton
      quiet
      actions={[
        {
          label: "Dodaj notatkę",
          icon: <NotebookText size={16} />,
          onClick: noop,
        },
        { label: "Znajdź", icon: <FileText size={16} />, onClick: noop },
      ]}
    />
  ),
};
