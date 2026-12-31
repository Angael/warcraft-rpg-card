import {
  classOptions,
  originOptionsOf,
  pathOptionsOf,
} from "@/domain/character/creationOptions";
import { Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { OptionStep } from "./OptionStep";

function Demo(
  props: Pick<
    React.ComponentProps<typeof OptionStep>,
    "label" | "options" | "shape" | "missing"
  >,
) {
  const [value, setValue] = useState("");
  return (
    <OptionStep
      {...props}
      value={value}
      onChange={setValue}
      details={
        value ? <Text style={{ padding: 20 }}>Szczegóły: {value}</Text> : null
      }
      invitation="Wskaż obrazek"
      onNext={() => {}}
    />
  );
}

const meta = {
  title: "Creation/Steps/OptionStep",
  component: Demo,
  args: {
    label: "Klasa",
    shape: "wide",
    options: classOptions(),
    missing: null,
  },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Classes: Story = {};
export const Paths: Story = {
  args: {
    label: "Ścieżka klasy",
    shape: "tall",
    options: pathOptionsOf("class:wojownik"),
  },
};
/** Some origins have no picture of their own. */
export const Origins: Story = {
  args: {
    label: "Pochodzenie",
    shape: "tall",
    options: originOptionsOf("race:ludzie"),
    missing: "Wybierz pochodzenie",
  },
};
