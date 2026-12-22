import { Button } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Swap } from "./Swap";

function Names() {
  const [at, setAt] = useState(0);
  return (
    <Button onClick={() => setAt((at + 1) % 3)}>
      <Swap id={at}>{["Grommash", "Ogr strażnik", "Jaina"][at]}</Swap>
    </Button>
  );
}

const meta = {
  title: "Composites/Campaign/Swap",
  component: Names,
} satisfies Meta<typeof Names>;
export default meta;

export const Text: StoryObj<typeof meta> = {};
