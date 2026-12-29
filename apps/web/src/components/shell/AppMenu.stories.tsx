import { useCharacterStore } from "@/store/characterStore";
import { useCloudCharacterListStore } from "@/store/cloudCharacterRepository";
import { useAuthStore } from "@/store/useAuthStore";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { AppMenu } from "./AppMenu";
import { AppTopBar } from "./AppTopBar";

function Fixture({
  signedIn,
  isAdmin = false,
  children,
}: {
  signedIn: boolean;
  isAdmin?: boolean;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    useCharacterStore.setState((s) => ({
      character: {
        ...s.character,
        isCreated: true,
        name: "Grokka Pieśń Burzy",
        raceId: "race:orkowie",
        classId: "class:szaman",
      },
    }));
    useAuthStore.setState({
      user: signedIn
        ? {
            id: "1",
            email: "gracz@example.com",
            name: "Gracz",
            picture: null,
            mcpEnabled: true,
            isAdmin,
          }
        : null,
      isAuthLoading: false,
      cloudEnabled: true,
    });
    return () => {
      useCharacterStore.setState({ character: previous });
      useAuthStore.setState({ user: null, cloudEnabled: false });
    };
  }, [signedIn, isAdmin]);
  return children;
}

const CLOUD_CHARACTERS = [
  "Czarnoksiężnik Potęga Pustki",
  "Dar Gonka",
  "Drakkari",
  "Rycerz Śmierci",
].map((name, index) => ({
  slug: `postac-${index}`,
  name,
  raceId: "race:orkowie",
  classId: "class:szaman",
  savedAt: "2026-12-01T12:00:00Z",
}));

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

export const Admin: Story = {
  render: () => (
    <Fixture signedIn isAdmin>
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

function CloudFixture({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const previous = useCloudCharacterListStore.getState();
    useCloudCharacterListStore.setState({
      characters: CLOUD_CHARACTERS,
    });
    return () => useCloudCharacterListStore.setState(previous);
  }, []);
  return children;
}

/** Each row's "⋯" opens its own menu on top of the list. */
export const ManyCharacters: Story = {
  render: () => (
    <Fixture signedIn>
      <CloudFixture>
        <AppMenu />
      </CloudFixture>
    </Fixture>
  ),
};
