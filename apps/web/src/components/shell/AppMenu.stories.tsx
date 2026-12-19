import { useCharacterStore } from "@/store/characterStore";
import { useAuthStore } from "@/store/useAuthStore";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { AppMenu } from "./AppMenu";
import { AppTopBar } from "./AppTopBar";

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
      cloudEnabled: true,
    });
    return () => {
      useCharacterStore.setState({ character: previous });
      useAuthStore.setState({ user: null, cloudEnabled: false });
    };
  }, [signedIn]);
  return children;
}

const meta = {
  title: "App shell/AppMenu",
  decorators: [
    (Story) => (
      <div style={{ display: "flex", justifyContent: "flex-end", padding: 12 }}>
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
      <AppMenu />
    </Fixture>
  ),
};

export const SignedOut: Story = {
  render: () => (
    <Fixture signedIn={false}>
      <AppMenu />
    </Fixture>
  ),
};

export const Navigation: Story = {
  render: () => (
    <Fixture signedIn>
      <div style={{ width: "100%" }}>
        <AppTopBar />
      </div>
    </Fixture>
  ),
};
