import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { HandbookSearch, type SearchPlace } from "./HandbookSearch";

function Leaf({ start }: { start: SearchPlace }) {
  const [place, setPlace] = useState(start);
  return (
    <div
      data-surface="night"
      style={{
        display: "flex",
        width: 430,
        height: 300,
        padding: "0 14px",
        background: "var(--bg-board)",
      }}
    >
      <HandbookSearch place={place} onPlace={setPlace} />
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/HandbookSearch",
  component: Leaf,
  args: { start: { query: "ogłusz", trail: [] } },
} satisfies Meta<typeof Leaf>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Results: Story = {};
export const Entry: Story = {
  args: { start: { query: "pech", trail: ["keyword:pech"] } },
};
export const NoResults: Story = {
  args: { start: { query: "qwxyz", trail: [] } },
};
