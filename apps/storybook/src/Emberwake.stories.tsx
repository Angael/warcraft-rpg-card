import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmberwakeLoader } from "../../web/src/components/loading/EmberwakeLoader";
import styles from "./Emberwake.stories.module.css";

const meta = {
  title: "Warcraft/Animated Crest",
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
