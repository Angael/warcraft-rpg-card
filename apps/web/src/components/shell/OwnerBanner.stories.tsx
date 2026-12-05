import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { OwnerBanner } from "./OwnerBanner";

function OwnerFixture({
  name,
  children,
}: {
  name: string | null;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const previousName = useCharacterStore.getState().character.name;
    useCharacterStore.setState((s) => ({
      character: { ...s.character, name: "Zhaara" },
    }));
    useCharacterOwnerStore.setState({
      owner: { id: "7", email: "gracz@example.com", name },
    });
    return () => {
      useCharacterOwnerStore.setState({ owner: null });
      useCharacterStore.setState((s) => ({
        character: { ...s.character, name: previousName },
      }));
    };
  }, [name]);
  return children;
}

const meta = {
  title: "Composites/OwnerBanner",
  component: OwnerBanner,
} satisfies Meta<typeof OwnerBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithName: Story = {
  decorators: [
    (Story) => (
      <OwnerFixture name="Anna Gracz">
        <Story />
      </OwnerFixture>
    ),
  ],
};

export const EmailOnly: Story = {
  decorators: [
    (Story) => (
      <OwnerFixture name={null}>
        <Story />
      </OwnerFixture>
    ),
  ],
};
