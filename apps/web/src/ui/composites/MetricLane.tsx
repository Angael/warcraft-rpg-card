import { Text } from "../primitives";
import classes from "./MetricLane.module.css";

interface MetricLaneProps {
  label: string;
  value: string;
}

export function MetricLane({ label, value }: MetricLaneProps) {
  return (
    <div className={classes.lane}>
      <Text size="xs" color="muted" uppercase weight="bold">
        {label}
      </Text>
      <Text weight="black">{value}</Text>
    </div>
  );
}
