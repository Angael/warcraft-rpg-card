import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../primitives";
import { Lightbox, type LightboxImage } from "./Lightbox";

const IMAGES: LightboxImage[] = [
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_03.avif",
    width: 567,
    height: 436,
    alt: "Paladyn",
    caption: "Podręcznik, s. 71",
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_05.avif",
    width: 600,
    height: 1153,
    alt: "Ruiny",
    caption: "Podręcznik, s. 72",
  },
  {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif",
    width: 1335,
    height: 707,
    alt: "Zakon",
    caption: "Podręcznik, s. 72",
  },
];

function Demo({ images }: { images: LightboxImage[] }) {
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(true);
  return (
    <>
      <Button onClick={() => setOpened(true)}>Otwórz</Button>
      <Lightbox
        images={images}
        index={index}
        onIndexChange={setIndex}
        opened={opened}
        onClose={() => setOpened(false)}
        title="Rycerz Srebrnej Dłoni"
      />
    </>
  );
}

const meta = {
  title: "Shared/Overlays/Lightbox",
  component: Demo,
  args: { images: IMAGES },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {};

export const Single: Story = { args: { images: IMAGES.slice(0, 1) } };
