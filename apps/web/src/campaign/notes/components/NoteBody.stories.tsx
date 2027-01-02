import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NoteBody } from "./NoteBody";

const SAMPLE = `## Port w Kul Tiras
Strażnicy biorą **łapówki**, ale ~~nie wszyscy~~ tylko nocna zmiana.

> [!warning] Pułapka
> Podłoga w magazynie się zapada. Sprawdź [Pancerz](/wiki/wpis/keyword%3Apancerz).

- [x] Spotkanie z kapitanem
- [ ] Przemyt skrzyń

| Kto | Cena |
|---|---|
| Strażnik | 5 sz |

---
Więcej: https://example.com`;

function Demo({ initial, hasBar }: { initial: string; hasBar?: boolean }) {
  const [text, setText] = useState(initial);
  return (
    <div style={{ maxWidth: "76ch" }}>
      <NoteBody
        text={text}
        label="Treść"
        placeholder="Pisz tutaj…"
        hasBar={hasBar}
        onChange={setText}
      />
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/NoteBody",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Markdown: Story = { args: { initial: SAMPLE } };
export const Empty: Story = { args: { initial: "" } };
/** The line with the caret shows its marks. */
export const Writing: Story = {
  args: { initial: SAMPLE },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Port w Kul Tiras"));
  },
};
/** With the format bar; what is on at the caret is pressed in. */
export const WithBar: Story = { args: { initial: SAMPLE, hasBar: true } };
