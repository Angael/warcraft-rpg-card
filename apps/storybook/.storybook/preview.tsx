import type { Preview } from "@storybook/react-vite";
import { StoryProviders } from "../../web/src/storybook/StoryProviders";

const preview: Preview = {
  parameters: {
    layout: "padded",
    options: {
      storySort: {
        order: [
          "Home",
          "Creation",
          "Sheet",
          [
            "Info",
            "Battle",
            "Stats",
            "Class",
            "Equipment",
            "Abilities",
            "Alchemy",
          ],
          "Wiki",
          "App shell",
          "Shared",
          ["Foundations", "Primitives", "Overlays", "Composites", "Domain"],
        ],
      },
    },
  },
  decorators: [
    (Story) => (
      <StoryProviders>
        <Story />
      </StoryProviders>
    ),
  ],
};

export default preview;
