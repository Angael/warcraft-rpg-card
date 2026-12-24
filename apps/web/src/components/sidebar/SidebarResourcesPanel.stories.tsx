/** The sheet's bars in the sidebar and in the phone's strip, for characters with one pool and with both. */
import { ResourceStrip } from "@/components/shell/ResourceStrip";
import { useCharacterStore } from "@/store/characterStore";
import { createMockCharacter } from "@/storybook/mockCharacter";
import { bothPools } from "@/test/bothPools";
import type { Character } from "@/types/character";
import { Card, Group } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SidebarResourcesPanel } from "./SidebarResourcesPanel";

function Bars() {
  return (
    <Group gap="lg" align="flex-start">
      <Card padding="md" style={{ width: 300 }}>
        <SidebarResourcesPanel />
      </Card>
      <Card padding="sm" style={{ width: 380 }}>
        <ResourceStrip />
      </Card>
    </Group>
  );
}

const seed = (character: Character) => () => {
  useCharacterStore.setState({ character });
};

const meta = {
  title: "App shell/Sidebar/Resources",
  component: Bars,
} satisfies Meta<typeof Bars>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OnePool: Story = { beforeEach: seed(createMockCharacter()) };

/** A rogue with „Temperament”: Energia, and Gniew beside it. */
export const BothPools: Story = {
  beforeEach: seed(bothPools("ability:ksiega_pojedynkow:temperament")),
};

/** A knight: Gniew, Energia beside it, and the warrior's Triumf. */
export const BothPoolsAndTriumf: Story = {
  beforeEach: seed(bothPools("pathOption:wojownik:rycerz:1:swiety_wojownik")),
};

/** Triumf beside three resources of the player's own: the strip has room for some, the panel shows all. */
export const OwnResources: Story = {
  beforeEach: seed(
    bothPools("pathOption:wojownik:rycerz:1:swiety_wojownik", (character) => ({
      ...character,
      resources: {
        ...character.resources,
        custom: [
          {
            id: "a",
            icon: "flame",
            color: "rose",
            name: "Determinacja",
            current: 5,
            max: 7,
          },
          {
            id: "b",
            icon: "leaf",
            color: "teal",
            name: "Totemy",
            current: 1,
            max: 3,
          },
          { id: "c", name: "Błogosławieństwa kapłana", current: 0, max: 2 },
        ],
      },
    })),
  ),
};
