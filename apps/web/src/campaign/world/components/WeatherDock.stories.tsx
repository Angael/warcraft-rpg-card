import { Button } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { WeatherSpin } from "@wrpg/campaign";
import { useState } from "react";
import { WeatherDockView } from "./WeatherDock";

const SPIN: WeatherSpin = {
  id: "spin-story",
  kind: "fog",
  shares: { clear: 2, clouds: 24, fog: 26, rain: 33, storm: 10, wind: 5 },
  seed: 2027,
};

/** The button is the GM's "OK". */
function Corner({ isNight }: { isNight?: boolean }) {
  const [isTaken, setIsTaken] = useState(false);
  const [round, setRound] = useState(0);
  return (
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <WeatherDockView
        key={round}
        spin={SPIN}
        isTaken={isTaken}
        isNight={isNight}
        onGone={() => {
          setIsTaken(false);
          setRound(round + 1);
        }}
      />
      <Button size="sm" variant="default" onClick={() => setIsTaken(true)}>
        OK
      </Button>
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/World/WeatherDock",
  component: Corner,
} satisfies Meta<typeof Corner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Day: Story = {};
export const Night: Story = { args: { isNight: true } };
