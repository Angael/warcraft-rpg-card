/**
 * Why: the standard sheet section: a parchment Card with an optional icon + title + description header,
 * a right-side action slot, and an optional collapse (CSS grid-rows animation, no JS measuring).
 * Narrow-aware: the description always spans the header's full width (never squeezed beside the actions),
 * and the right-side slot wraps under the title when both don't fit on one line, so titles aren't cut.
 * Give the tile `container: tile / inline-size` (via className) to also hide the title icon under 380px.
 * Use in: top-level sections of sheet tabs and the sidebar. Nested blocks inside a tile use Card surface="inset".
 */
import { ChevronDown } from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import {
  Card,
  type CardProps,
  Text,
  Title,
  type TitleProps,
} from "../primitives";
import classes from "./UiTile.module.css";

interface UiTileProps extends Omit<CardProps, "title"> {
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
  const bodyId = useId();
  const canCollapse = collapsible && Boolean(title);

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
    </div>
  ) : null;

  const header = titleContent ? (
    <div className={classes.header}>
      {canCollapse ? (
        <button
          type="button"
          className={classes.toggle}
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => setExpanded((o) => !o)}
        >
          <ChevronDown
            size={16}
            className={classes.chevron}
            data-expanded={expanded || undefined}
          />
          {titleContent}
        </button>
      ) : (
        <div className={classes.headerStatic}>{titleContent}</div>
      )}
      {rightSection ? (
        <div className={classes.rightSection}>{rightSection}</div>
      ) : null}
      {description ? (
        <Text
          size="sm"
          color="muted"
          className={classes.description}
          data-indented={canCollapse || undefined}
        >
          {description}
        </Text>
      ) : null}
    </div>
  ) : null;

  if (!title) return <Card {...cardProps}>{children}</Card>;

  return (
    <Card {...cardProps}>
      {header}
      {canCollapse ? (
        <div
          id={bodyId}
          className={classes.collapse}
          data-expanded={expanded || undefined}
          inert={!expanded}
        >
          <div className={classes.collapseInner}>
            <div className={classes.body}>{children}</div>
          </div>
        </div>
      ) : (
        <div className={classes.body}>{children}</div>
      )}
    </Card>
  );
}
