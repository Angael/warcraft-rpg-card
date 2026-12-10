import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProfileTile } from "./ProfileTile";

const meta = {
  title: "Sheet/Info/Profile",
  component: ProfileTile,
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof ProfileTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dalinar: Story = {};
export const Narrow: Story = {
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <ProfileTile {...args} />
    </div>
  ),
};
