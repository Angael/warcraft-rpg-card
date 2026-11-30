import type { Meta, StoryObj } from "@storybook/react-vite";
import type { HandbookImage } from "@wrpg/handbook";
import { EntryIllustrations, EntryPortrait } from "./EntryIllustrations";

const RYCERZ: HandbookImage[] = [
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni.avif",
    page: 71,
    width: 218,
    height: 354,
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_02.avif",
    page: 71,
    width: 333,
    height: 435,
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_03.avif",
    page: 71,
    width: 567,
    height: 436,
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_04.avif",
    page: 71,
    width: 585,
    height: 428,
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_05.avif",
    page: 72,
    width: 600,
    height: 1153,
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif",
    page: 72,
    width: 1335,
    height: 707,
  },
];

const width = (maxWidth: number) => (Story: () => React.ReactNode) => (
  <div style={{ maxWidth }}>
    <Story />
  </div>
);

const meta = {
  title: "Composites/Handbook Illustrations",
  component: EntryIllustrations,
} satisfies Meta<typeof EntryIllustrations>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Entry page band: six illustrations, all visible, justified to the width. */
export const Band: Story = {
  args: { name: "Rycerz Srebrnej Dłoni", images: RYCERZ },
  decorators: [width(1100)],
};

/** Finder detail pane. */
export const Pane: Story = {
  args: { name: "Rycerz Srebrnej Dłoni", images: RYCERZ, placement: "pane" },
  decorators: [width(760)],
};

/** Phone width: rows re-split lower. */
export const Phone: Story = {
  args: { name: "Rycerz Srebrnej Dłoni", images: RYCERZ },
  decorators: [width(370)],
};

/** A lone illustration becomes the header portrait beside the title. */
export const HeaderPortrait: Story = {
  args: { name: "Ludzie", images: [] },
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <EntryPortrait
        name="Aqir — Mantydzi"
        image={{
          src: "/wiki/images/origin/aqir_mantydzi.avif",
          page: 38,
          width: 575,
          height: 575,
        }}
      />
      <h2>Aqir — Mantydzi</h2>
    </div>
  ),
};

/** Tables keep their art in the side column. */
export const SideColumn: Story = {
  args: {
    name: "Aqir — Mantydzi",
    placement: "aside",
    images: [
      {
        src: "/wiki/images/origin/aqir_mantydzi.avif",
        page: 38,
        width: 575,
        height: 575,
      },
    ],
  },
  decorators: [width(320)],
};

/** A panorama: one image that fills the band. */
export const Panorama: Story = {
  args: {
    name: "Aqir",
    images: [
      {
        src: "/wiki/images/race/aqir.avif",
        page: 30,
        width: 1266,
        height: 338,
      },
    ],
  },
  decorators: [width(1100)],
};
