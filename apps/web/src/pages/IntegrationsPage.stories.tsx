import type { Meta, StoryObj } from "@storybook/react-vite";
import { Integrations, SignedOut } from "./IntegrationsPage";
const data = {
  url: "https://example.org/mcp",
  connections: [],
  characters: [
    { name: "Sali", slug: "sali", mode: "read", revision: "", versions: [] },
  ],
  client: null,
};
export default {
  title: "App shell/Integracje MCP",
  component: Integrations,
  args: { data, search: "", onChange: () => {} },
} satisfies Meta<typeof Integrations>;
export const Settings: StoryObj<typeof Integrations> = {};
export const SignedOutConsent: StoryObj = {
  render: () => <SignedOut isConnecting onSignIn={() => {}} />,
};
export const Consent: StoryObj<typeof Integrations> = {
  args: {
    search: "?client_id=example",
    data: {
      ...data,
      client: { name: "Agent", redirect: "https://example.org/callback" },
    },
  },
};
