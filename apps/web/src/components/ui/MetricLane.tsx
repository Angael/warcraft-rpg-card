import { Text } from "@/components/ui/primitives";
import classes from "./MetricLane.module.css";

interface MetricLaneProps {
  label: string;
  value: string;
}

export function MetricLane({ label, value }: MetricLaneProps) {
  return (
    <div className={classes.lane}>
      <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
        {label}
      </Text>
      <Text fw={800}>{value}</Text>
    </div>
  );
}
