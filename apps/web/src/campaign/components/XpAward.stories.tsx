import type { Meta, StoryObj } from "@storybook/react-vite";
import { XpAwardMoment } from "./XpAward";

const meta = {
  title: "Overlays/XpAwardMoment",
  component: XpAwardMoment,
  parameters: { layout: "fullscreen" },
  args: {
    onAccept: () => {},
    gain: {
      raw: 40,
      coefficient: 110,
      gained: 44,
      fromLevel: 5,
      toLevel: 5,
      fromXP: 60,
      toXP: 104,
      fromNeeded: 175,
      toNeeded: 175,
    },
  },
} satisfies Meta<typeof XpAwardMoment>;
export default meta;

export const Experience: StoryObj<typeof meta> = {};

export const LevelUp: StoryObj<typeof meta> = {
  args: {
    gain: {
      raw: 285,
      coefficient: 107.8,
      gained: 307.2,
      fromLevel: 11,
      toLevel: 12,
      fromXP: 262.8,
      toXP: 245,
      fromNeeded: 325,
      toNeeded: 350,
    },
  },
};

export const TwoLevels: StoryObj<typeof meta> = {
  args: {
    gain: {
      raw: 220,
      coefficient: 100,
      gained: 220,
      fromLevel: 3,
      toLevel: 5,
      fromXP: 90,
      toXP: 35,
      fromNeeded: 125,
      toNeeded: 175,
    },
  },
};
