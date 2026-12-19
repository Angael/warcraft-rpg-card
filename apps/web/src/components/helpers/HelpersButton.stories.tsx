import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { HelpersButton } from "./HelpersButton";

const meta = {
  title: "App shell/HelpersButton",
  component: HelpersButton,
  beforeEach: seedMockCharacter,
  decorators: [
    (Story) => (
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HelpersButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The top bar's "Helpery" button, closed. */
export const Closed: Story = {};

/** Open: success levels, quick sum and scratch notes in one popover. */
export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Helpery" }),
    );
    await expect(
      within(document.body).getByRole("dialog", { name: "Helpery" }),
    ).toBeVisible();
  },
};
