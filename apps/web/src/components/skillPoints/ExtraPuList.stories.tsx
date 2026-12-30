import {
  addExtraPu,
  removeExtraPu,
  updateExtraPu,
} from "@/domain/character/extraPu";
import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ExtraPu } from "@wrpg/campaign";
import { useState } from "react";
import { ExtraPuList } from "./ExtraPuList";

function Editable({ entries }: { entries: ExtraPu[] }) {
  const [character, setCharacter] = useState(() => ({
    ...createMockCharacter(),
    extraPu: entries,
  }));
  return (
    <ExtraPuList
      entries={character.extraPu}
      onAdd={(entry) => setCharacter(addExtraPu(character, entry))}
      onUpdate={(id, change) =>
        setCharacter(updateExtraPu(character, id, change))
      }
      onRemove={(id) => setCharacter(removeExtraPu(character, id))}
    />
  );
}

const meta = {
  title: "App shell/Skill points/ExtraPuList",
  component: Editable,
  args: { entries: [] },
} satisfies Meta<typeof Editable>;
export default meta;

export const Empty: StoryObj<typeof meta> = {};
export const Filled: StoryObj<typeof meta> = {
  args: {
    entries: [
      { id: "recipe:mikstura_prawdziwego_spokoju", pu: 1, reason: "" },
      { id: "gm", pu: 2, reason: "" },
      { id: "a", pu: 1, reason: "Trening u mistrza miecza w Wichrogrodzie" },
    ],
  },
};
