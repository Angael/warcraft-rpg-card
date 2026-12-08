import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { WizardSummaryStep } from "./WizardSummaryStep";

const preview = createCharacterFromWizardInput({
  characterName: "",
  raceId: "race:ludzie",
  originId: "origin:ludzie:krolestwo_stormwind",
  classId: "class:wojownik",
  pathId: "classPath:wojownik:gladiator",
  baseCharacteristics: recommendedCharacteristics(""),
  grantChoices: { "class:wojownik/characteristic": "sta" },
  size: "Średni",
});

function Demo({ loaded, nameTaken }: { loaded: boolean; nameTaken?: boolean }) {
  const [name, setName] = useState("Varian");
  return (
    <WizardSummaryStep
      characterName={name}
      setCharacterName={setName}
      preview={loaded ? preview : null}
      nameTaken={nameTaken}
    />
  );
}

const meta = {
  title: "Composites/WizardSummaryStep",
  component: Demo,
  args: { loaded: true },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HumanGladiator: Story = {};
export const Loading: Story = { args: { loaded: false } };
/** Signed in, and a cloud character already has this name. */
export const NameTaken: Story = { args: { nameTaken: true } };
