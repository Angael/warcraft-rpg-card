import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ImageMosaic, type MosaicImage } from "./ImageMosaic";
import { Lightbox } from "./Lightbox";

// Storybook serves the app's public folder, so the handbook art doubles as sample pictures.
const IMAGES: MosaicImage[] = [
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni.avif",
    width: 218,
    height: 354,
    alt: "Sztandar",
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_03.avif",
    width: 567,
    height: 436,
    alt: "Paladyn",
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_04.avif",
    width: 585,
    height: 428,
    alt: "Kaplica",
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_05.avif",
    width: 600,
    height: 1153,
    alt: "Ruiny",
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif",
    width: 1335,
    height: 707,
    alt: "Zakon",
  },
];

const meta = {
  title: "Shared/Composites/ImageMosaic",
  component: ImageMosaic,
  args: { images: IMAGES },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 900 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ImageMosaic>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Under `stripBelow` (560px) the set becomes a swipeable strip. */
export const PhoneStrip: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 370 }}>
        <Story />
      </div>
    ),
  ],
};

export const Single: Story = { args: { images: IMAGES.slice(0, 1) } };

export const Pair: Story = { args: { images: IMAGES.slice(1, 3) } };

/** Paired with the Lightbox, as the wiki uses it. */
export const WithLightbox: Story = {
  render: (args) => {
    const [open, setOpen] = useState<number | null>(null);
    return (
      <>
        <ImageMosaic {...args} onOpen={setOpen} />
        <Lightbox
          images={args.images.map((i) => ({
            ...i,
            caption: `Źródło: ${i.alt}`,
          }))}
          index={open ?? 0}
          onIndexChange={setOpen}
          opened={open !== null}
          onClose={() => setOpen(null)}
          title="Galeria"
        />
      </>
    );
  },
};
