import { loadRider } from "@/components/companions/companionFixture";
import { useBags } from "@/components/companions/useCompanions";
import { withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PackDialog } from "./PackDialog";

function PackHorse() {
  const [bag] = useBags();
  return bag ? <PackDialog bag={bag} onClose={() => {}} /> : null;
}

const meta = {
  title: "Sheet/Equipment/Packing",
  component: PackHorse,
  loaders: [loadRider],
  decorators: [withCharacter],
} satisfies Meta<typeof PackHorse>;
export default meta;

export const Horse: StoryObj<typeof meta> = {};
