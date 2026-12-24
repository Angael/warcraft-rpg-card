/** Edits the draft in GmBonusDialog. Both resource bars use the same visual catalog. */
import {
  CUSTOM_COLORS,
  CUSTOM_ICONS,
  type ResourceAppearance,
  customVisual,
} from "@/components/shared/resourceVisuals";
import { IconButton, Popover, Stack, Text } from "@/ui";
import { Circle, CircleCheck } from "lucide-react";
import s from "./GmBonusDialog.module.css";

export function ResourceAppearancePicker({
  index,
  value,
  onChange,
}: {
  index: number;
  value: ResourceAppearance;
  onChange: (change: ResourceAppearance) => void;
}) {
  const {
    iconId: key,
    colorId: shade,
    icon: Icon,
    color,
  } = customVisual(value);

  return (
    <Popover
      title="Wygląd zasobu"
      width={252}
      trigger={
        <IconButton
          size={36}
          variant="default"
          tooltip={`Wygląd zasobu ${index + 1}`}
        >
          <Icon size={20} color={color} />
        </IconButton>
      }
    >
      <Stack gap="xs">
        <Text size="xs" weight="semibold">
          Ikona
        </Text>
        <div className={s.options}>
          {(Object.keys(CUSTOM_ICONS) as (keyof typeof CUSTOM_ICONS)[]).map(
            (icon) => {
              const [OptionIcon, label] = CUSTOM_ICONS[icon];
              return (
                <IconButton
                  key={icon}
                  tooltip={label}
                  size={36}
                  variant={key === icon ? "default" : "subtle"}
                  aria-pressed={key === icon}
                  onClick={() => onChange({ icon })}
                >
                  <OptionIcon size={20} color={color} />
                </IconButton>
              );
            },
          )}
        </div>
        <Text size="xs" weight="semibold">
          Kolor
        </Text>
        <div className={s.options}>
          {(Object.keys(CUSTOM_COLORS) as (keyof typeof CUSTOM_COLORS)[]).map(
            (color) => {
              const Swatch = shade === color ? CircleCheck : Circle;
              return (
                <IconButton
                  key={color}
                  tooltip={CUSTOM_COLORS[color]}
                  size={36}
                  variant="subtle"
                  aria-pressed={shade === color}
                  onClick={() => onChange({ color })}
                >
                  <Swatch
                    size={24}
                    fill={`var(--tone-resource-${color})`}
                    color="var(--bg-solid)"
                  />
                </IconButton>
              );
            },
          )}
        </div>
      </Stack>
    </Popover>
  );
}
