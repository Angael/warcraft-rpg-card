import { Card, type CardProps } from "@mantine/core";
import classes from "./PanelCard.module.css";

interface PanelCardProps extends CardProps {
  highlighted?: boolean;
}

export function PanelCard({
  highlighted: _highlighted = false,
  className,
  ...cardProps
}: PanelCardProps) {
  const classNames = [classes.panelCard, className].filter(Boolean).join(" ");

  return <Card withBorder radius="xl" className={classNames} {...cardProps} />;
}
