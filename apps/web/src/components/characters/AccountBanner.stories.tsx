import type { Meta, StoryObj } from "@storybook/react-vite";
import { AccountBanner } from "./AccountBanner";

const meta = {
  title: "Home/AccountBanner",
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 640 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const SignedOut: Story = {
  render: () => <AccountBanner status="signedOut" onSignIn={() => {}} />,
};

export const SignedIn: Story = {
  render: () => (
    <AccountBanner
      status="signedIn"
      name="Grokka Pieśń Burzy"
      email="grokka@example.com"
      picture={null}
      onSignOut={() => {}}
    />
  ),
};

/** Sign-out sends the pending cloud save first. */
export const SigningOut: Story = {
  render: () => (
    <AccountBanner
      status="signedIn"
      name="Grokka Pieśń Burzy"
      email="grokka@example.com"
      picture={null}
      onSignOut={() => {}}
      signingOut
    />
  ),
};
