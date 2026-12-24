import { Button } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Invitation } from "./Invitation";

const meta = {
  title: "Composites/Campaign/Invitation",
  component: Invitation,
  args: {
    invite: {
      id: "1",
      name: "Mroczny Portal",
      gmName: "Marek",
      characters: [
        { name: "Grommash", raceId: "race:orkowie" },
        { name: "Zhaara Pieśń Burzy", raceId: "race:trolle" },
      ],
    },
    seated: { name: "Sali", raceId: "race:sethrakowie" },
    children: <Button size="md">Dołącz jako Sali</Button>,
  },
} satisfies Meta<typeof Invitation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Seated: Story = {};
export const EmptyChair: Story = {
  args: {
    seated: undefined,
    children: <Button size="md">Stwórz postać</Button>,
  },
};
/** The first one at the table. */
export const FirstPlayer: Story = {
  args: { invite: { ...meta.args.invite, characters: [] } },
};
