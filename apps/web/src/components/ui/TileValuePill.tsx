import { Text } from "@/components/ui/primitives";
import type { ReactNode } from "react";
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
