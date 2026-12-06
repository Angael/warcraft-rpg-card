import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { WikiNotFound } from "./WikiNotFound";

const meta = {
  title: "Composites/Wiki Not Found",
  component: WikiNotFound,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: { what: "race:nieznana_rasa" },
} satisfies Meta<typeof WikiNotFound>;

export default meta;
type Story = StoryObj<typeof meta>;

export const UnknownEntry: Story = {};
