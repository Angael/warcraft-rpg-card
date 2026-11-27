import type { ReactNode } from "react";
import { Text } from "../primitives";
import classes from "./TileValuePill.module.css";

interface TileValuePillProps {
  label: string;
  value: ReactNode;
}

export function TileValuePill({ label, value }: TileValuePillProps) {
  return (
    <div className={classes.pill}>
      <Text className={classes.label}>{label}</Text>
      <Text className={classes.value}>{value}</Text>
    </div>
  );
}
