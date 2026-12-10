import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../primitives";
import { Stepper } from "./Stepper";

const meta = {
  title: "Composites/Stepper",
  component: Stepper,
  args: {
    "aria-label": "Decyzje ścieżki",
    steps: [
      {
        key: "1",
        label: "Poziom 1",
        state: "auto",
        status: "Automatycznie",
        value: "Furia bitewna",
        details: "Szczegóły zdolności.",
      },
      {
        key: "4",
        label: "Poziom 4",
        state: "done",
        value: "+4 CHA · Dodatkowy Gniew",
        details: "Wybrane opcje i ich efekty.",
        actions: (
          <Button size="xs" variant="subtle">
            Zmień
          </Button>
        ),
      },
      {
        key: "7",
        label: "Poziom 7",
        state: "pending",
        status: "Do wyboru",
        actions: <Button size="xs">Wybierz</Button>,
      },
      {
        key: "11",
        label: "Poziom 11",
        state: "locked",
        value: "3 opcje do wyboru",
        details: "Opcje tego poziomu.",
      },
    ],
  },
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
