import type { Meta, StoryObj } from "@storybook/react-vite";
import { Group, MenuItem, Stack, Text, UseButton, UseWayLabel } from "../index";

const meta = { title: "Primitives/UseButton" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => {};
const hint = <Text size="sm">Zapłacisz: −3 Energii · 1 tura</Text>;

/** Every state side by side: the spark is the same, the state changes the fill. */
export const States: Story = {
  render: () => (
    <Stack gap="md">
      <Group gap="md">
        <UseButton
          state="ready"
          label="Użyj"
          hint={hint}
          aria-label="Użyj"
          onClick={noop}
        />
        <UseButton
          state="muted"
          label="Użyj"
          hint={<Text size="sm">Brakuje 2 Energii</Text>}
          aria-label="Użyj (Brakuje 2 Energii)"
          onClick={noop}
        />
        <UseButton
          state="used"
          label="Użyto"
          aria-label="Użyto"
          onClick={noop}
        />
      </Group>
      <Group gap="md">
        <UseButton
          state="ready"
          toggle
          label="Wejdź"
          hint={hint}
          aria-label="Wejdź"
          onClick={noop}
        />
        <UseButton
          state="active"
          toggle
          label="Aktywny · 2 tury"
          hint={<Text size="sm">Kliknij, aby zakończyć.</Text>}
          aria-label="Aktywny, zakończ"
          onClick={noop}
        />
        <UseButton
          state="ready"
          toggle
          label="Zmień stan"
          hint={<Text size="sm">Zakończy: „Stan bitewny”</Text>}
          aria-label="Zmień stan"
          onClick={noop}
        />
      </Group>
    </Stack>
  ),
};

const ways = (
  <>
    <MenuItem onSelect={noop}>
      <UseWayLabel label="Bronią jednoręczną" detail="2 Energii" />
    </MenuItem>
    <MenuItem onSelect={noop}>
      <UseWayLabel
        label="Bronią dwuręczną"
        detail="4 Energii · 1 tura"
        muted="Brakuje 1 Energii"
      />
    </MenuItem>
  </>
);

/** Several ways of use: the main part uses the first, the chevron lists each with its cost. */
export const SplitWaysOpen: Story = {
  render: () => (
    <div
      style={{ minHeight: 180, display: "flex", justifyContent: "flex-end" }}
    >
      <UseButton
        state="ready"
        label="Użyj"
        hint={hint}
        aria-label="Użyj"
        onClick={noop}
        menu={ways}
        defaultMenuOpened
      />
    </div>
  ),
};

export const SplitMuted: Story = {
  render: () => (
    <UseButton
      state="muted"
      label="Użyj"
      aria-label="Użyj"
      onClick={noop}
      menu={ways}
    />
  ),
};
