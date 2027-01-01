import { loadRider } from "@/components/companions/companionFixture";
import { createGear, gearFromText } from "@/domain/character/gear";
import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { InventoryTile } from "./InventoryTile";

const meta = {
  title: "Sheet/Equipment/Inventory",
  component: InventoryTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof InventoryTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};

/** Every item type, bonuses on and off, rolls, a long description and alchemy. */
export const Full: Story = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.gear = [
        createGear({
          name: "Kostur",
          damage: "1d8+1/10 STR",
          weight: 1.5,
          notes: "+5 UM",
          enabledBonuses: [0],
        }),
        createGear({
          name: "Zaklęta kosa",
          damage: "1d10+1/10 STR",
          weight: 2,
          notes:
            "Relikt, broń dwuręczna. +4 do wszystkich statystyk\nMagiczne ostrze (pasywne): zapewnia +10 do szansy na trafienie krytyczne, a obrażenia rosną o 1/10 SPT.",
          enabledBonuses: [24],
        }),
        createGear({
          name: "Pawęż Poltriego",
          type: "shield",
          inUse: true,
          blockChance: 15,
          magical: true,
          weight: 0.4,
          notes: "+3 STA",
        }),
        createGear({ name: "Kolczuga", armorValue: 1.25, weight: 2 }),
        createGear({ name: "Hełm", armorValue: 1, weight: 0.5, stowed: true }),
        createGear({ name: "Skórzane rękawice", armorValue: 0.5 }),
        createGear({ name: "Skórzane buty", armorValue: 0.5 }),
        createGear({
          name: "Krzyż Świętego Światła",
          notes:
            "+2 SPT Wzmacniasz kolejny efekt uzdrowienia na sobie lub sojuszniku o 1/10 SPT. Możesz aktywować raz na godzinę (darmowa akcja „wzmocnienie”).",
          enabledBonuses: [0],
        }),
        ...[
          "Broszka Alor'el +2 INT, +2 SPT",
          "4x Mikstura energii (1d6+3)",
          "Lina 1 j",
          "Prowiant na 5 dni 0,5 j",
          "Skrzynka ze srebrnymi monetami",
        ].map((line) => gearFromText(line)),
      ];
      character.gear.push(
        ...(
          [
            ["recipe:mikstura_leczaca", 2, "Od Zhaary, leczy 1d8+5"],
            ["recipe:mikstura_magicznego_oczyszczenia_t", 1, ""],
            ["ingredient:sloneczna_trawa", 3, ""],
            ["ingredient:krew_krolow", 12, ""],
            ["ingredient:krew_krolow", 2, "Z targu w Darkshire, 5 zł"],
          ] as const
        ).map(([alchemyId, count, notes]) =>
          createGear({ alchemyId, name: "", count, notes }),
        ),
      );
      return { character };
    },
  ],
};

/** Handbook items offered while a name is typed. */
export const Suggestions: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByLabelText("Nazwa nowego przedmiotu"),
      "2x mikstura",
    );
  },
};

/** A horse with packed bags, a second mount in the stable and items to move. */
export const Saddlebags: Story = { loaders: [loadRider] };

export const Empty: Story = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      return { character: { ...character, gear: [] } };
    },
  ],
};

export const Reward: Story = {
  loaders: [
    async () => {
      const { character } = await loadDalinar();
      character.classId = "class:wojownik";
      character.pathId = "classPath:wojownik:pogromca";
      character.gear = [
        createGear({
          type: "melee",
          name: "Szczęśliwy Harpun",
          rewardId: "pathOption:wojownik:pogromca:1:harpun",
          inUse: true,
          damage: "1d6+1/20 STR",
        }),
      ];
      return { character };
    },
  ],
};
