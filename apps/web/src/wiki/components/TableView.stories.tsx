import type { Meta, StoryObj } from "@storybook/react-vite";
import { TableView } from "./Entry";

const meta = {
  title: "Wiki/Handbook Table",
  component: TableView,
} satisfies Meta<typeof TableView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LinkedEffects: Story = {
  args: {
    columns: ["Rodzaj Formy", "Efekty"],
    rows: [
      ["Forma Wrony", "Szansa na [[Ukrycie|skill:ukrycie]] rośnie o +1/5 SPT."],
      ["Forma Niedźwiedzia", "Odporność na Magię rośnie o +1."],
    ],
  },
};

/** Long cells hold paragraphs and lists. */
export const LongCells: Story = {
  args: {
    columns: ["Poziom", "Otrzymywane bonusy"],
    rows: [
      ["9", "+1 Pancerza (Manifestacji), +2 Życia Mnicha"],
      [
        "11",
        "Wybierz 1 z poniższych:\n- Determinacja (pasywna): kiedy Manifestacja otrzymuje obrażenia, Mnich regeneruje 1 punkt Życia i Energii.\n- Płaszcz Światłości (pasywna): sojusznicy w promieniu do 4j. otrzymują tylko połowę obrażeń od zdolności obszarowych.",
      ],
      [
        "Aura Pychy",
        "Kiedy ginie istota, której zadałeś obrażenia, regenerujesz 1 punkt Energii.\n\nAura Pychy: zwiększa szansę na sukces akcji ofensywnych.",
      ],
    ],
  },
};
