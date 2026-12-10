import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import {
  Badge,
  Button,
  Group,
  IconButton,
  PlainButton,
  Stack,
  TONES,
  Text,
} from "../index";

const VARIANTS = ["filled", "light", "outline", "subtle", "default"] as const;

const meta = {
  title: "Shared/Primitives/Button",
  component: Button,
  args: {
    children: "Dodaj broń",
    variant: "filled",
    tone: "accent",
    size: "sm",
  },
  argTypes: {
    variant: { control: "inline-radio", options: VARIANTS },
    tone: { control: "select", options: TONES },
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

/** Every semantic tone in every variant. Buttons only take tones, never palette hues. */
export const Matrix: Story = {
  render: () => (
    <Stack gap="sm">
      {TONES.map((t) => (
        <Group key={t} gap="xs">
          <Text size="xs" color="muted" style={{ width: 64 }}>
            {t}
          </Text>
          {VARIANTS.map((v) => (
            <Button key={v} tone={t} variant={v} size="compact-sm">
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

/**
 * `tooltip` is required: a string doubles as the accessible name; a rich node needs `aria-label`;
 * `tooltip={null}` is the explicit opt-out (still needs `aria-label`).
 */
export const IconButtons: Story = {
  render: () => (
    <Stack gap="md">
      <Group>
        {VARIANTS.map((v) => (
          <IconButton
            key={v}
            tooltip={`Edytuj (${v})`}
            variant={v}
            tone="accent"
          >
            <Pencil size={16} />
          </IconButton>
        ))}
        <IconButton
          tooltip="Usuń z chmury"
          tone="danger"
          variant="light"
          size="lg"
        >
          <Trash2 size={18} />
        </IconButton>
      </Group>
      <Group>
        <IconButton
          aria-label="Usuń broń"
          tooltip={<b>Usuń broń — nie da się cofnąć</b>}
          tone="danger"
        >
          <Trash2 size={16} />
        </IconButton>
        <IconButton aria-label="Zamknij" tooltip={null}>
          <X size={16} />
        </IconButton>
        <Text size="xs" color="muted">
          rich tooltip · explicit opt-out (null)
        </Text>
      </Group>
    </Stack>
  ),
};

export const Badges: Story = {
  render: () => (
    <Stack gap="sm">
      {(["light", "filled", "outline", "dot"] as const).map((v) => (
        <Group key={v} gap="xs">
          {TONES.map((t) => (
            <Badge key={t} tone={t} variant={v}>
              {t}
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
      <Group gap="xs">
        <Badge uppercase={false} tone="info">
          Zdolność
        </Badge>
        <Badge uppercase={false} variant="outline" tone="neutral">
          2k6+3
        </Badge>
      </Group>
    </Stack>
  ),
};

/** No chrome of its own: for custom clickable areas (rows, chips, avatar triggers) styled by `className`. */
export const Plain: Story = {
  render: () => (
    <PlainButton
      style={{
        padding: "8px 12px",
        borderRadius: 12,
        border: "1px dashed var(--border-strong)",
      }}
    >
      <Text size="sm" weight="semibold">
        Notatka z 27.11
      </Text>
      <Text size="xs" color="muted">
        Kliknij, aby otworzyć
      </Text>
    </PlainButton>
  ),
};
