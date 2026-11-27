import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Badge, Button, Group, IconButton, Stack, Text } from "../index";

const VARIANTS = ["filled", "light", "outline", "subtle", "default"] as const;
const COLORS = ["orange", "red", "teal", "blue", "grape", "gray"];

const meta = {
  title: "Primitives/Button",
  component: Button,
  args: {
    children: "Dodaj broń",
    variant: "filled",
    color: "orange",
    size: "sm",
  },
  argTypes: {
    variant: { control: "inline-radio", options: VARIANTS },
    color: { control: "select", options: COLORS },
    size: {
      control: "select",
      options: [
        "xs",
        "sm",
        "md",
        "lg",
        "compact-xs",
        "compact-sm",
        "compact-md",
      ],
    },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Matrix: Story = {
  render: () => (
    <Stack gap="sm">
      {COLORS.map((c) => (
        <Group key={c} gap="xs">
          <Text size="xs" w={56} c="dimmed">
            {c}
          </Text>
          {VARIANTS.map((v) => (
            <Button key={v} color={c} variant={v} size="compact-sm">
              {v}
            </Button>
          ))}
        </Group>
      ))}
    </Stack>
  ),
};

export const Sections: Story = {
  render: () => (
    <Group>
      <Button leftSection={<Plus size={16} />}>Dodaj</Button>
      <Button variant="light" loading>
        Zapisz
      </Button>
      <Button variant="default" disabled>
        Wyłączony
      </Button>
    </Group>
  ),
};

export const IconButtons: Story = {
  render: () => (
    <Group>
      {VARIANTS.map((v) => (
        <IconButton key={v} aria-label="Edytuj" variant={v} color="orange">
          <Pencil size={16} />
        </IconButton>
      ))}
      <IconButton aria-label="Usuń" color="red" variant="light" size="lg">
        <Trash2 size={18} />
      </IconButton>
    </Group>
  ),
};

export const Badges: Story = {
  render: () => (
    <Stack gap="sm">
      {(["light", "filled", "outline", "dot"] as const).map((v) => (
        <Group key={v} gap="xs">
          {COLORS.map((c) => (
            <Badge key={c} color={c} variant={v}>
              {c}
            </Badge>
          ))}
        </Group>
      ))}
      <Group gap="xs">
        {(["xs", "sm", "md", "lg"] as const).map((s) => (
          <Badge key={s} size={s}>
            Pasywna {s}
          </Badge>
        ))}
      </Group>
    </Stack>
  ),
};
