import { PanelCard } from "@/components/ui/PanelCard";
import {
  Group,
  Text,
  Title,
  type TitleProps,
} from "@/components/ui/primitives";
import { type CardProps, Collapse, UnstyledButton } from "@mantine/core";
import { ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";
import classes from "./UiTile.module.css";

interface UiTileProps extends CardProps {
  title?: ReactNode;
  titleIcon?: ReactNode;
  titleProps?: Omit<TitleProps, "children">;
  titleAddon?: ReactNode;
  description?: string;
  rightSection?: ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  children?: ReactNode;
}

export function UiTile({
  title,
  titleIcon,
  titleProps,
  titleAddon,
  description,
  rightSection,
  collapsible = true,
  defaultExpanded = true,
  children,
  ...cardProps
}: UiTileProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const titleContent = title ? (
    <div className={classes.headerMain}>
      <div className={classes.titleLine}>
        {titleIcon ? (
          <span className={classes.titleIcon}>{titleIcon}</span>
        ) : null}
        <Title order={3} {...titleProps}>
          {title}
        </Title>
        {titleAddon}
      </div>
      {description ? (
        <Text size="sm" c="dimmed">
          {description}
        </Text>
      ) : null}
    </div>
  ) : null;

  const header = titleContent ? (
    <Group justify="space-between" align="center" wrap="nowrap">
      {collapsible ? (
        <UnstyledButton
          onClick={() => setExpanded((o) => !o)}
          style={{ flex: 1 }}
        >
          <Group gap="xs" wrap="nowrap">
            <ChevronDown
              size={16}
              style={{
                transition: "transform 200ms ease",
                transform: expanded ? "rotate(0deg)" : "rotate(-90deg)",
                color: "var(--mantine-color-dimmed)",
                flexShrink: 0,
              }}
            />
            {titleContent}
          </Group>
        </UnstyledButton>
      ) : (
        <div style={{ flex: 1 }}>{titleContent}</div>
      )}
      {rightSection ? (
        <div
          className={classes.rightSection}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          {rightSection}
        </div>
      ) : null}
    </Group>
  ) : null;

  const body = title ? (
    <div className={classes.body}>{children}</div>
  ) : (
    children
  );

  return (
    <PanelCard padding="md" {...cardProps}>
      {header}
      {collapsible ? <Collapse in={expanded}>{body}</Collapse> : body}
    </PanelCard>
  );
}
