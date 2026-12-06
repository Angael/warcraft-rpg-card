import type { Meta, StoryObj } from "@storybook/react-vite";
import { PathDecisionModal } from "./PathDecisionModal";

const meta = {
  title: "Overlays/PathDecisionModal",
  component: PathDecisionModal,
  args: {
    title: "Gladiator · poziom 4",
    optionIds: [
      "pathOption:wojownik:gladiator:4:specjalizacja_topory",
      "pathOption:wojownik:gladiator:4:specjalizacja_miecze",
    ],
    choose: 1,
    onClose: () => {},
    onSubmit: () => {},
  },
} satisfies Meta<typeof PathDecisionModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ChooseOne: Story = {};

export const CharacteristicPicks: Story = {
  args: {
    title: "Truciciel · poziom 16",
    optionIds: ["pathOption:lotr:truciciel:16:2_do_trzech_wybranych_cech"],
    initialSelected: [
      "pathOption:lotr:truciciel:16:2_do_trzech_wybranych_cech",
    ],
  },
};
