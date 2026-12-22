import { Button } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { RoundCurtain } from "./RoundCurtain";

/** The number flies to the one in the corner. */
function Rounds() {
  const [round, setRound] = useState(1);
  const [shown, setShown] = useState(true);
  const target = useRef<HTMLSpanElement>(null);
  return (
    <div style={{ minHeight: 500 }}>
      <span ref={target}>{round}</span>
      <Button
        onClick={() => {
          setRound(round + 1);
          setShown(true);
        }}
      >
        Następna runda
      </Button>
      {shown ? (
        <RoundCurtain
          key={round}
          round={round}
          opens="Ogr strażnik"
          target={target}
          onEnd={() => setShown(false)}
        />
      ) : null}
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/RoundCurtain",
  component: Rounds,
} satisfies Meta<typeof Rounds>;
export default meta;

export const NewRound: StoryObj<typeof meta> = {};
