import type { Preview } from "@storybook/react-vite";
import { StoryProviders } from "../../web/src/storybook/StoryProviders";

const preview: Preview = {
  parameters: {
    layout: "padded",
    options: {
      storySort: {
        order: [
          "Foundations",
          "Primitives",
          "Overlays",
          "Composites",
          "Compare",
          "Warcraft",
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
