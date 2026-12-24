import { Button } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check } from "lucide-react";
import { useState } from "react";
import { UnlockBurst, useJustUnlocked } from "./UnlockBurst";

function Demo() {
  const [done, setDone] = useState(false);
  const fresh = useJustUnlocked(done);
  return (
    <div style={{ padding: 90 }}>
      <span style={{ position: "relative", display: "inline-block" }}>
        <Button
          tone={done ? "success" : "neutral"}
          variant={done ? "light" : "default"}
          leftSection={done ? <Check size={13} /> : undefined}
          onClick={() => setDone(!done)}
        >
          {done ? "Ukończone" : "Oznacz jako ukończone"}
        </Button>
        {fresh ? <UnlockBurst /> : null}
      </span>
    </div>
  );
}

const meta = {
  title: "Shared/Composites/UnlockBurst",
  component: Demo,
} satisfies Meta<typeof Demo>;

export default meta;

/** Click the button: the burst plays only when it turns on. */
export const OnTurningOn: StoryObj<typeof meta> = {};
