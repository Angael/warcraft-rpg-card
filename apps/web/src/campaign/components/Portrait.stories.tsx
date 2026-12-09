import { createMockCharacter } from "@/storybook/mockCharacter";
import { Group } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CharacterPortrait, CreaturePortrait, nextKind } from "./Portrait";

const meta = {
  title: "Composites/Campaign/Portrait",
  component: CreaturePortrait,
  args: { name: "Ogr strażnik", kind: "enemy" },
} satisfies Meta<typeof CreaturePortrait>;
export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  render: ({ name }) => (
    <Group gap="sm">
      <CharacterPortrait name="Grommash" character={createMockCharacter()} />
      <CharacterPortrait name="Grommash" />
      <CreaturePortrait name={name} kind="enemy" />
      <CreaturePortrait name={name} kind="npc" />
      <CreaturePortrait name={name} kind="ally" />
    </Group>
  ),
};

/** The GM switches an enemy to an NPC and back. */
export const Switchable: Story = {
  render: (args) => {
    const [kind, setKind] = useState(args.kind);
    return (
      <CreaturePortrait
        {...args}
        kind={kind}
        onToggleKind={() => setKind(nextKind(kind))}
      />
    );
  },
};
