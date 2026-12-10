import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmberwakeLoader } from "./EmberwakeLoader";
import styles from "./EmberwakeLoader.stories.module.css";

const meta = {
  title: "Shared/Composites/EmberwakeLoader",
  component: EmberwakeLoader,
  args: { label: "Wczytywanie…" },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className={styles.stage}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EmberwakeLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Emberwake: Story = {};
