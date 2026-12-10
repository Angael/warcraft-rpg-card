import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Group,
  Kbd,
  Stack,
  TONES,
  Text,
  type TextColor,
  Title,
} from "../index";

const meta = {
  title: "Shared/Primitives/Text",
  component: Text,
  args: { children: "Atak bronią dystansową" },
  argTypes: {
    as: { control: "inline-radio", options: ["p", "span", "div", "label"] },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
    weight: {
      control: "inline-radio",
      options: ["regular", "medium", "semibold", "bold", "black"],
    },
    color: {
      control: "select",
      options: ["default", "secondary", "muted", "faint", "link", ...TONES],
    },
    align: { control: "inline-radio", options: ["left", "center", "right"] },
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Leave a prop out and it is inherited from the parent, like plain CSS. */
export const Playground: Story = {};

/**
 * Inheritance: set size/colour once on the outer Text; inner runs only say what is different.
 * A bare `<Text as="span">` always matches the sentence around it.
 */
export const Inheritance: Story = {
  render: () => (
    <Stack gap="md" style={{ maxWidth: 520 }}>
      <Text size="xs" color="muted">
        <Text as="span" weight="bold" color="secondary">
          Poziom 2:
        </Text>{" "}
        Sprawny Pływak (pasywna) — na początku tury test Pływania może
        przywrócić standardowy zasięg Ruchu.
      </Text>
      <Text size="sm">
        Obrażenia: 1d8 +{" "}
        <Text as="span" weight="bold" color="info">
          1/20 STR
        </Text>
        , szansa:{" "}
        <Text as="span" weight="bold" color="magic">
          WS + MBB
        </Text>{" "}
        + 10
      </Text>
    </Stack>
  ),
};

export const Variants: Story = {
  render: () => (
    <Stack gap="sm" style={{ maxWidth: 520 }}>
      <Title order={1}>Title 1</Title>
      <Title order={2}>Title 2</Title>
      <Title order={3}>Title 3 — tile headers</Title>
      <Title order={4}>Title 4</Title>
      <Text size="md">Body md</Text>
      <Text size="sm" color="muted">
        Muted sm — helper text
      </Text>
      <Text size="xs" uppercase weight="bold" color="secondary">
        Uppercase label
      </Text>
      <Text size="sm" color="danger" weight="semibold">
        Error / overspent
      </Text>
      <Text lineClamp={2} size="sm">
        Line clamp 2: Ochrona, jaka jest zapewniana postaci. Może być wynikiem
        zdolności lub zbroi, którą przyodziewa bohater. Zmniejsza obrażenia od
        większości obrażeń (poza przebijającymi i prawdziwymi).
      </Text>
      <Text truncate size="sm" style={{ maxWidth: 220 }}>
        Truncate: bardzo długa nazwa przedmiotu która się nie zmieści
      </Text>
    </Stack>
  ),
};

const INK: TextColor[] = ["default", "secondary", "muted", "faint", "link"];

/** `color` takes semantic colours only: ink levels for hierarchy, tones for meaning. */
export const Colors: Story = {
  render: () => (
    <Stack gap="md">
      <Group gap="lg">
        {INK.map((c) => (
          <Text key={c} color={c} weight="semibold">
            {c}
          </Text>
        ))}
      </Group>
      <Group gap="lg">
        {TONES.map((c) => (
          <Text key={c} color={c} weight="semibold">
            {c}
          </Text>
        ))}
      </Group>
    </Stack>
  ),
};

export const Keys: Story = {
  render: () => (
    <Group gap={4}>
      <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
    </Group>
  ),
};
