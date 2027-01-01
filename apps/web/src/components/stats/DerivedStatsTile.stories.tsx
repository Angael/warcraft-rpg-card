import { createGear } from "@/domain/character/gear";
import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { choiceKey } from "@wrpg/handbook";
import { type ReactNode, useLayoutEffect } from "react";
import { DerivedStatsTile } from "./DerivedStatsTile";

function VeteranFixture({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    const character = createDefaultCharacter();
    character.experience.level = 8;
    character.classId = "class:wojownik";
    character.pathId = "classPath:wojownik:gladiator";
    character.pathOptionIds = [
      "pathOption:wojownik:gladiator:7:specjalizacja_tarcze",
    ];
    character.gear = [
      createGear({
        name: "Pawęż",
        type: "shield",
        inUse: true,
        blockChance: 15,
      }),
    ];
    character.characteristics.AGY.base = 20;
    character.characteristics.STA.base = 20;
    character.skills["skill:spostrzegawczosc"] = { rank: 3 };
    character.skills["skill:wytrzymalosc"] = { rank: 3 };
    character.skills["skill:unik"] = { rank: 2, boughtLevels: [1, 2] };
    character.skillChanceBonusesByKey["skill:unik"] = 5;
    useCharacterStore.setState({ character });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, []);

  return children;
}

const meta = {
  title: "Sheet/Stats/Derived Stats",
  component: DerivedStatsTile,
} satisfies Meta<typeof DerivedStatsTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Veteran: Story = {
  decorators: [
    (Story) => (
      <VeteranFixture>
        <Story />
      </VeteranFixture>
    ),
  ],
};
export const Equipment: StoryObj<typeof meta> = {
  render: () => <DerivedStatsTile />,
  beforeEach: () => {
    const previous = useCharacterStore.getState().character;
    const character = createDefaultCharacter();
    character.gear = ["+2 Szybkości", "+0/+0/+1", "+3 odporności na magię"].map(
      (notes) => createGear({ name: "Pierścień", notes, enabledBonuses: [0] }),
    );
    useCharacterStore.setState({ character });
    return () => useCharacterStore.setState({ character: previous });
  },
};
/** In the saddle of the player's own mount, with movement written as "7 j." and as a formula. */
export const OwnMount: StoryObj<typeof meta> = {
  render: () => <DerivedStatsTile />,
  beforeEach: () => {
    const previous = useCharacterStore.getState().character;
    const character = createDefaultCharacter();
    character.isCreated = true;
    character.companions = [
      {
        id: "mount",
        kind: "mount",
        name: "Gallant",
        health: null,
        active: true,
        note: "",
        block: {
          type: "Bestia",
          size: "Duży",
          stats: { move: "7 j.", charge: "10", run: "12+1/10 AGY" },
          characteristics: {},
          abilities: [],
        },
      },
    ];
    character.riddenCompanionId = "mount";
    useCharacterStore.setState({ character });
    return () => useCharacterStore.setState({ character: previous });
  },
};

export const PairedShields: Story = {
  beforeEach: () => {
    const previous = useCharacterStore.getState().character;
    const character = createDefaultCharacter();
    character.classId = "class:paladyn";
    character.pathId = "classPath:paladyn:tarczownik";
    const key = choiceKey(
      "pathOption:paladyn:tarczownik:1:droga_wyrozumialosci",
      "narzedzie",
    );
    character.grantChoices[key] = "dwie_tarcze";
    character.gear = [
      createGear({
        type: "shield",
        name: "Pawęż",
        blockChance: 15,
        inUse: true,
      }),
      createGear({
        type: "shield",
        name: "Puklerz",
        blockChance: 20,
        inUse: true,
      }),
    ];
    useCharacterStore.setState({ character });
    return () => useCharacterStore.setState({ character: previous });
  },
};
