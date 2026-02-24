import { Text } from "@mantine/core";
import type { ReactNode } from "react";
import classes from "./PanelHeader.module.css";

interface PanelHeaderProps {
  icon?: ReactNode;
  title: string;
}

export function PanelHeader({ icon, title }: PanelHeaderProps) {
  return (
    <div className={classes.header}>
      {icon ? <span className={classes.iconBadge}>{icon}</span> : null}
      <Text fw={800}>{title}</Text>
    </div>
  );
}
