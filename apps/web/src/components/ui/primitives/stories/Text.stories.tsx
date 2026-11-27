import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack, Text, Title } from "../index";

const meta = {
  title: "Primitives/Text",
  component: Text,
  args: { children: "Atak bronią dystansową", size: "md" },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack gap="sm" maw={520}>
      <Title order={1}>Title 1</Title>
      <Title order={2}>Title 2</Title>
      <Title order={3}>Title 3 — tile headers</Title>
      <Title order={4}>Title 4</Title>
      <Text>Body md</Text>
      <Text size="sm" c="dimmed">
        Dimmed sm — helper text
      </Text>
      <Text size="xs" tt="uppercase" fw={700} c="gray.7">
        Uppercase label
      </Text>
      <Text size="sm" c="red" fw={600}>
        Error / overspent
      </Text>
      <Text lineClamp={2} size="sm">
        Line clamp 2: Ochrona, jaka jest zapewniana postaci. Może być wynikiem
        zdolności lub zbroi, którą przyodziewa bohater. Zmniejsza obrażenia od
        większości obrażeń (poza przebijającymi i prawdziwymi).
      </Text>
      <Text truncate size="sm" maw={220}>
        Truncate: bardzo długa nazwa przedmiotu która się nie zmieści
      </Text>
    </Stack>
  ),
};
