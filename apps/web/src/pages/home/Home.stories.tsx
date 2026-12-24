import {
  GamesStageView,
  type StageItem,
} from "@/components/characters/GamesStage";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ClassRibbon } from "./ClassRibbon";
import { HandbookBento } from "./HandbookBento";
import { RaceRail } from "./RaceRail";

const meta = {
  title: "Home/Sections",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => {};

type Raw =
  | Omit<Extract<StageItem, { kind: "character" }>, "onSelect">
  | Omit<Extract<StageItem, { kind: "campaign" }>, "onSelect">;

const GAMES: Raw[] = [
  {
    kind: "character",
    key: "character:current",
    name: "Zhaara",
    raceId: "race:draenei",
    classId: "class:lotr",
    originId: "origin:draenei:armia_swiatlosci",
    pathId: "classPath:lotr:msciciel",
    level: 10,
    savedAt: "2026-12-06T20:55:00Z",
    campaign: { id: "c1", name: "Cienie nad Durotarem", inCombat: true },
    isCurrent: true,
    onDelete: noop,
  },
  {
    kind: "character",
    key: "character:dalinar",
    name: "Dalinar Kholin",
    raceId: "race:ludzie",
    classId: "class:wojownik",
    savedAt: "2026-12-21T19:11:00Z",
    onDelete: noop,
  },
  {
    kind: "campaign",
    key: "campaign:c2",
    id: "c2",
    name: "Upadek Zul'Gurub",
    characterCount: 4,
    inCombat: false,
    onDelete: noop,
  },
  {
    kind: "character",
    key: "character:sali",
    name: "Sali deWąż Vel Serpentinus della Jaszczur",
    raceId: "race:sethrakowie",
    classId: "class:druid",
    savedAt: "2026-12-21T19:07:00Z",
    onDelete: noop,
  },
  {
    kind: "character",
    key: "character:grokka",
    name: "Grokka Pieśń Burzy",
    raceId: "race:orkowie",
    classId: "class:szaman",
    savedAt: "2026-12-01T10:00:00Z",
    onDelete: noop,
  },
];

/** Clicking a tile shows it in the banner (in the app a cloud character loads first). */
function Stage({ games, start }: { games: Raw[]; start: string | null }) {
  const [focus, setFocus] = useState(start);
  const items = games.map(
    (g) => ({ ...g, onSelect: () => setFocus(g.key) }) as StageItem,
  );
  return (
    <GamesStageView
      items={items}
      focusKey={focus}
      onCreate={noop}
      onImport={noop}
      newCampaign={{ hint: "Jako mistrz gry", onClick: noop }}
      isAdmin
    />
  );
}

/** Characters and campaigns in the rail; the open character in the banner. */
export const Games: Story = {
  render: () => <Stage games={GAMES} start="character:current" />,
};

/** A campaign you run, picked in the rail. */
export const GamesCampaign: Story = {
  render: () => <Stage games={GAMES} start="campaign:c2" />,
};

/** Cloud characters but none open: the invitation over the rail. */
export const GamesNoneOpen: Story = {
  render: () => <Stage games={GAMES.slice(1)} start={null} />,
};

/** No character yet: chapter art cycles behind the invitation; the rail only offers to create. */
export const GamesEmpty: Story = {
  render: () => <Stage games={[]} start={null} />,
};

/** Account and cloud list still resolving. */
export const GamesLoading: Story = {
  render: () => (
    <GamesStageView focusKey={null} onCreate={noop} onImport={noop} />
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
