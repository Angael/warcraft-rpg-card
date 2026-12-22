import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { GmScreen } from "./GmScreen";

/** The folding screen on its own. The rows are in GmBoard. */
function Screen({ startOpen = true, full = false, materials = true }) {
  const [open, setOpen] = useState(startOpen);
  const [count, setCount] = useState(3);
  const board = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  return (
    <div ref={board}>
      <GmScreen
        open={open}
        onOpenChange={setOpen}
        board={board}
        screenRef={screen}
        side={
          materials ? <div style={{ height: 120 }}>Materiały</div> : undefined
        }
        onAdd={full ? undefined : () => setCount(count + 1)}
      >
        <div style={{ height: 180 }} />
      </GmScreen>
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/GmScreen",
  component: Screen,
} satisfies Meta<typeof Screen>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const Folded: Story = { args: { startOpen: false } };
export const NoRoom: Story = { args: { full: true } };
/** No materials slot: the right leaf is blank. */
export const NoMaterials: Story = { args: { materials: false } };
