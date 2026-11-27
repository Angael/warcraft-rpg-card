import { Tooltip as MantineTooltip, type TooltipProps } from "@mantine/core";

const MOBILE_TOOLTIP_EVENTS = {
  hover: true,
  focus: true,
  touch: true,
} as const;

export function BetterTooltip(props: TooltipProps) {
  return <MantineTooltip {...props} withArrow events={MOBILE_TOOLTIP_EVENTS} />;
}
