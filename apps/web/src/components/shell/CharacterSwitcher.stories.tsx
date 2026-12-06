import { useCharacterStore } from "@/store/characterStore";
import { useAuthStore } from "@/store/useAuthStore";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { CharacterSwitcher } from "./CharacterChip";

function Fixture({
  signedIn,
  children,
}: {
  signedIn: boolean;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    useCharacterStore.setState((s) => ({
      character: {
        ...s.character,
        isCreated: true,
        name: "Grokka Pieśń Burzy",
        raceId: "orkowie",
        classId: "szaman",
      },
    }));
    useAuthStore.setState({
      user: signedIn
        ? { id: "1", email: "gracz@example.com", name: "Gracz", picture: null }
        : null,
      isAuthLoading: false,
    });
    return () => {
      useCharacterStore.setState({ character: previous });
      useAuthStore.setState({ user: null });
    };
  }, [signedIn]);
  return children;
}

const meta = {
  title: "Composites/CharacterSwitcher",
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const SignedIn: Story = {
  render: () => (
    <Fixture signedIn>
      <CharacterSwitcher />
    </Fixture>
  ),
};

export const SignedOut: Story = {
  render: () => (
    <Fixture signedIn={false}>
      <CharacterSwitcher />
    </Fixture>
  ),
};
