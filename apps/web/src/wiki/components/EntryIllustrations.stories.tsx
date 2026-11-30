import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntryIllustrations } from "./EntryIllustrations";

const meta = {
  title: "Composites/Handbook Illustrations",
  component: EntryIllustrations,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 350 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EntryIllustrations>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {
  args: {
    name: "Aqir",
    images: [
      {
        src: "/wiki/images/race/aqir.avif",
        page: 38,
        width: 1266,
        height: 338,
      },
    ],
  },
};

export const Pair: Story = {
  args: {
    name: "Aqir",
    images: [
      {
        src: "/wiki/images/origin/aqir_mantydzi.avif",
        page: 38,
        width: 575,
        height: 575,
      },
      {
        src: "/wiki/images/race/aqir.avif",
        page: 30,
        width: 1266,
        height: 338,
      },
    ],
  },
};

export const Gallery: Story = {
  args: {
    name: "Czarnoksiężnik Czarnego Żniwa",
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_czarnoksieznik_czarnego_zniwa.avif",
        page: 150,
        width: 498,
        height: 621,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_czarnoksieznik_czarnego_zniwa_02.avif",
        page: 150,
        width: 583,
        height: 440,
      },
    ],
  },
};

export const Compact: Story = {
  args: { ...Gallery.args, compact: true },
};
