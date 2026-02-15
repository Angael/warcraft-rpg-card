import { Collapse, Group, Text, UnstyledButton } from "@mantine/core";
import { ChevronRight } from "lucide-react";
import { type ReactNode, useState } from "react";
import classes from "./CollapsibleSection.module.css";

interface CollapsibleSectionProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function CollapsibleSection({
  title,
  defaultOpen = false,
  children,
}: CollapsibleSectionProps) {
  const [opened, setOpened] = useState(defaultOpen);

  return (
    <div className={classes.root}>
      <UnstyledButton
        className={classes.control}
        onClick={() => setOpened((o) => !o)}
        data-active={opened || undefined}
      >
        <Group justify="space-between" wrap="nowrap">
          <Text fw={700} size="lg">
            {title}
          </Text>
          <ChevronRight
            size={18}
            className={classes.chevron}
            data-rotate={opened || undefined}
          />
        </Group>
      </UnstyledButton>
      <Collapse in={opened}>
        <div className={classes.panel}>{children}</div>
      </Collapse>
    </div>
  );
}
