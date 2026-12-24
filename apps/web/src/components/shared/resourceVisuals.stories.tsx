import { Group, Stack, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RESOURCE_VISUALS, type ResourceKey } from "./resourceVisuals";

const NAMES: Record<ResourceKey, string> = {
  health: "Zdrowie",
  energy: "Energia",
  rage: "Gniew",
  stamina: "Kondycja",
  preparation: "Punkty Przygotowania",
  triumph: "Triumf",
  runicPower: "Moc Runiczna",
  other: "Własne zasoby gracza i inne",
};

const meta = { title: "Shared/Domain/Resource icons" } satisfies Meta;
export default meta;

/** Each resource at the sizes used on ability cards (15px), in bars (16px), and enlarged. */
export const Icons: StoryObj<typeof meta> = {
  render: () => (
    <Stack gap="sm">
      {(Object.keys(NAMES) as ResourceKey[]).map((key) => {
        const { icon: Icon, tone } = RESOURCE_VISUALS[key];
        return (
          <Group key={key} gap="md" style={{ color: `var(--tone-${tone})` }}>
            <Icon size={15} />
            <Icon size={16} strokeWidth={2.25} />
            <Icon size={48} />
            <Text as="span">{NAMES[key]}</Text>
          </Group>
        );
      })}
    </Stack>
  ),
};
