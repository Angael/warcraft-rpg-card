import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { GmScreen } from "./GmScreen";

/** A three-leaf folding screen. Press an add button a few times: the number in the ring stamps in and sparks fly. The rows are in GmBoard. */
function Screen({
  startOpen = true,
  full = false,
  isTarget = false,
  materials = true,
}) {
  const [open, setOpen] = useState(startOpen);
  const [count, setCount] = useState(3);
  const board = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const burstAt = useRef<((box: DOMRect) => void) | null>(null);
  return (
    <div ref={board}>
      <GmScreen
        open={open}
        onToggle={() => setOpen(!open)}
        count={count}
        isTarget={isTarget}
        board={board}
        screenRef={screen}
        headingRef={null}
        burstAt={burstAt}
        side={
          materials ? <div style={{ height: 120 }}>Materiały</div> : undefined
        }
        onAdd={
          full
            ? undefined
            : () => {
                setCount(count + 1);
                const box = screen.current?.getBoundingClientRect();
                if (box) burstAt.current?.(box);
              }
        }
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
/** A row dragged from the table is held over it. */
export const RowOverIt: Story = { args: { isTarget: true } };
export const NoRoom: Story = { args: { full: true } };
/** Without the right leaf (no materials slot). */
export const TwoLeaves: Story = { args: { materials: false } };
