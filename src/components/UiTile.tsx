import { PanelCard } from "@/components/ui/PanelCard";
import {
  type CardProps,
  Collapse,
  Group,
  Text,
  Title,
  type TitleProps,
  UnstyledButton,
} from "@mantine/core";
import {
  Backpack,
  BookText,
  Brain,
  Briefcase,
  ChevronDown,
  Flame,
  HeartPulse,
  ScrollText,
  Shield,
  Sparkles,
  Sword,
  UserRound,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import classes from "./UiTile.module.css";

interface UiTileProps extends CardProps {
  title?: string;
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

  const autoIcon = (() => {
    if (!title) return null;
    const normalized = title.toLocaleLowerCase("pl-PL");
    if (normalized.includes("informacje")) return <UserRound size={16} />;
    if (normalized.includes("zdolno")) return <Sparkles size={16} />;
    if (normalized.includes("umiejętno")) return <BookText size={16} />;
    if (normalized.includes("uzbrojeni")) return <Sword size={16} />;
    if (
      normalized.includes("zbroja") ||
      normalized.includes("statystyki walki")
    )
      return <Shield size={16} />;
    if (normalized.includes("ekwipun") || normalized.includes("przedmioty"))
      return <Backpack size={16} />;
    if (normalized.includes("lore")) return <ScrollText size={16} />;
    if (normalized.includes("obłęd")) return <Brain size={16} />;
    if (normalized.includes("zasoby")) return <HeartPulse size={16} />;
    if (normalized.includes("klasa")) return <Flame size={16} />;
    if (normalized.includes("waluta")) return <Briefcase size={16} />;
    return null;
  })();

  const resolvedTitleIcon = titleIcon ?? autoIcon;

  const titleContent = title ? (
    <div className={classes.headerMain}>
      <div className={classes.titleLine}>
        {resolvedTitleIcon ? (
          <span className={classes.titleIcon}>{resolvedTitleIcon}</span>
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
    <Group justify="space-between" align="flex-start" wrap="nowrap">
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
