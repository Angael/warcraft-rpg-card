import { Text } from "../primitives";
import classes from "./MetricLane.module.css";

interface MetricLaneProps {
  label: string;
  value: string;
}

export function MetricLane({ label, value }: MetricLaneProps) {
  return (
    <div className={classes.lane}>
      <Text size="xs" c="muted" tt="uppercase" fw={700}>
        {label}
      </Text>
      <Text fw={800}>{value}</Text>
    </div>
  );
}
