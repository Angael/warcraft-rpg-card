import { Text, ThemeIcon, Tooltip } from "@mantine/core";
import { type ReactNode, memo } from "react";
import classes from "../BattleTab.module.css";

interface BattleMetricCellProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  tone: "range" | "defense" | "movement" | "attack";
  surfaceClassName: string;
  tooltip?: string;
}

export const BattleMetricCell = memo(function BattleMetricCell({
  label,
  value,
  icon,
  tone,
  surfaceClassName,
  tooltip,
}: BattleMetricCellProps) {
  const toneClassName =
    tone === "range"
      ? classes.metricCellRange
      : tone === "attack"
        ? classes.metricCellAttack
        : tone === "movement"
          ? classes.metricCellMovement
          : classes.metricCellDefense;

  return (
    <div
      className={`${surfaceClassName} ${classes.metricCell} ${toneClassName}`}
    >
      <ThemeIcon
        size={34}
        radius="xl"
        variant="light"
        className={classes.metricIcon}
      >
        {icon}
      </ThemeIcon>
      <div className={classes.metricBody}>
        {tooltip ? (
          <Tooltip
            label={tooltip}
            multiline
            maw={420}
            withArrow
            events={{ focus: true, hover: true, touch: true }}
          >
            <Text
              size="xs"
              className={classes.metricLabel}
              style={{ cursor: "help" }}
            >
              {label}
            </Text>
          </Tooltip>
        ) : (
          <Text size="xs" className={classes.metricLabel}>
            {label}
          </Text>
        )}
        <Text fw={800} className={classes.metricValue}>
          {value}
        </Text>
      </div>
    </div>
  );
});
