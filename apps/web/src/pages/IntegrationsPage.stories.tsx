import type { Meta, StoryObj } from "@storybook/react-vite";
import { Integrations } from "./IntegrationsPage";
const EDITED_AT = Date.parse("2026-12-29T12:30:00");
const data = {
  url: "https://example.org/mcp",
  ownerId: 7,
  characters: [
    {
      name: "Sali",
      slug: "sali",
      mode: "read",
      revision: "",
      versions: [{ id: "v1", date: EDITED_AT }],
      adminEdits: [
        {
          at: EDITED_AT,
          reason: "Usunięcie powtórzonego przedmiotu i wpisanie obrażeń kosy.",
          changes: [
            {
              field: "gear.3",
              item: "Znak lasu",
              before: { id: "note-3" },
              after: null,
            },
            {
              field: "gear.7.damage",
              item: "Kosa Eluny",
              before: null,
              after: "1d10+1/10 STR",
            },
          ],
        },
      ],
    },
    {
      name: "Dalinar Kholin",
      slug: "dalinar",
      mode: "write",
      revision: "",
      versions: [],
      adminEdits: [],
    },
  ],
};
export default {
  title: "App shell/Integracje MCP",
  component: Integrations,
  args: { data, onChange: () => {} },
} satisfies Meta<typeof Integrations>;
export const Settings: StoryObj<typeof Integrations> = {};
