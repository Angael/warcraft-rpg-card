import { Text, Tooltip } from "@/ui";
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
      <span className={classes.metricIcon}>{icon}</span>
      <div className={classes.metricBody}>
        {tooltip ? (
          <Tooltip label={tooltip} width={420}>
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
        <Text weight="black" className={classes.metricValue}>
          {value}
        </Text>
      </div>
    </div>
  );
});
