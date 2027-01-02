import { Card } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { WeatherForm } from "./WeatherForm";

const meta = {
  title: "Composites/Campaign/World/WeatherForm",
  component: WeatherForm,
  args: {
    weather: { kind: "storm" },
    onSet: () => {},
    onDone: () => {},
  },
  decorators: [
    (Story) => (
      <Card padding="md" style={{ width: 620, maxWidth: "100%" }}>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof WeatherForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Day: Story = {};
export const Night: Story = { args: { isNight: true } };
export const Own: Story = {
  args: {
    weather: {
      kind: "custom",
      name: "Deszcz popiołu",
      icon: "flame",
      color: "red",
    },
  },
};
