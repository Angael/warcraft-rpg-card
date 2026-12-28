import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NoteBody } from "./NoteBody";

const SAMPLE = `## Port w Kul Tiras
Strażnicy biorą **łapówki**, ale ~~nie wszyscy~~ tylko nocna zmiana.

> [!warning] Pułapka
> Podłoga w magazynie się zapada. Sprawdź [[Pancerz|keyword:pancerz]].

- [x] Spotkanie z kapitanem
- [ ] Przemyt skrzyń

| Kto | Cena |
|---|---|
| Strażnik | 5 sz |

---
Więcej: https://example.com`;

function Demo({ initial }: { initial: string }) {
  const [text, setText] = useState(initial);
  return (
    <div style={{ maxWidth: "76ch" }}>
      <NoteBody
        text={text}
        label="Treść"
        placeholder="Pisz tutaj… [[ wstawia wpis z wiki"
        minRows={6}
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
/** `[[` and a few letters: the entries open under that line. */
export const LinkPicker: Story = {
  args: { initial: "Straż w porcie nosi " },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText("Treść"));
    // `[[` types one bracket.
    await userEvent.type(canvas.getByRole("textbox"), "[[[[panc");
  },
};
