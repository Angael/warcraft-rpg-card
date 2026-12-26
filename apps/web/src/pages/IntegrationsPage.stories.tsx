import type { Meta, StoryObj } from "@storybook/react-vite";
import { Integrations } from "./IntegrationsPage";
const data = {
  url: "https://example.org/mcp",
  texts: false,
  characters: [
    { name: "Sali", slug: "sali", mode: "read", revision: "", versions: [] },
  ],
};
export default {
  title: "App shell/Integracje MCP",
  component: Integrations,
  args: { data, onChange: () => {} },
} satisfies Meta<typeof Integrations>;
export const Settings: StoryObj<typeof Integrations> = {};
