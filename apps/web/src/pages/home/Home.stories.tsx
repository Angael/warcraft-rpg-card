import type { Meta, StoryObj } from "@storybook/react-vite";
import { ClassRibbon } from "./ClassRibbon";
import { HandbookBento } from "./HandbookBento";
import { HomeHeroView } from "./HomeHero";
import { RaceRail } from "./RaceRail";

const meta = {
  title: "Home/Sections",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => {};

/** No character yet: chapter art cycles behind the invitation. */
export const HeroIntro: Story = {
  render: () => <HomeHeroView onCreate={noop} />,
};

/** Active character with a chosen path: path art, race portrait as fallback picture, class crest. */
export const HeroCharacter: Story = {
  render: () => (
    <HomeHeroView
      onCreate={noop}
      character={{
        name: "Grokka Pieśń Burzy",
        raceId: "race:orkowie",
        classId: "class:szaman",
        pathId: "classPath:szaman:prorok",
        level: 6,
      }}
    />
  ),
};

/** Fresh character before a path: class art; long name wraps. */
export const HeroCharacterNoPath: Story = {
  render: () => (
    <HomeHeroView
      onCreate={noop}
      character={{
        name: "Lady Seraphine z Wysokiego Kamienia",
        raceId: "race:ludzie",
        classId: "class:paladyn",
        level: 1,
      }}
    />
  ),
};

/** Unknown race/class ids: no art, initial instead of a portrait. */
export const HeroCharacterNoArt: Story = {
  render: () => (
    <HomeHeroView onCreate={noop} character={{ name: "Bezimienny" }} />
  ),
};

export const Classes: Story = {
  render: () => <ClassRibbon activeClassId="mag" />,
};

export const Handbook: Story = {
  render: () => <HandbookBento />,
};

export const Races: Story = {
  render: () => <RaceRail activeRaceId="gnomy" />,
};
