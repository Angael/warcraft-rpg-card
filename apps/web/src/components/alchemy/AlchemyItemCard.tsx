import { Group, Stack, Text } from "@/ui";
import { type ReactNode, useState } from "react";
import classes from "./HerbalismHelperPanel.module.css";

interface AlchemyItemCardProps {
  name: string;
  imageSrc?: string;
  commonness?: ReactNode;
  headerBadge?: ReactNode;
  headerAction?: ReactNode;
  stockCount: ReactNode;
  hasStock: boolean;
  stockActions: ReactNode;
  dimmed?: boolean;
  scaleImage?: boolean;
  children: ReactNode;
}

/** Pieces that can be used, and the ones a mount carries. */
export function AlchemyStockCount({
  carried,
  packed,
}: { carried: number; packed: number }) {
  return (
    <>
      x{carried}
      {packed ? (
        <Text as="span" size="xs" weight="regular" color="muted">
          {" "}
          w jukach {packed}
        </Text>
      ) : null}
    </>
  );
}

export function AlchemyItemCard({
  name,
  imageSrc,
  commonness,
  headerBadge,
  headerAction,
  stockCount,
  hasStock,
  stockActions,
  dimmed = false,
  scaleImage = false,
  children,
}: AlchemyItemCardProps) {
  const [imageMissing, setImageMissing] = useState(false);
  const iconInitials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className={classes.alchemyItemCard}
      data-dimmed={dimmed ? "yes" : "no"}
    >
      <Group justify="space-between" align="start" wrap="nowrap">
        <Group gap="sm" align="start" wrap="nowrap">
          <div
            className={classes.alchemyItemImageWrap}
            data-scale-image={scaleImage ? "yes" : "no"}
          >
            {imageSrc && !imageMissing ? (
              <img
                src={imageSrc}
                alt={name}
                className={classes.alchemyItemImage}
                onError={() => setImageMissing(true)}
              />
            ) : (
              <div className={classes.alchemyItemImageFallback}>
                {iconInitials}
              </div>
            )}
          </div>

          <Stack gap={4} className={classes.alchemyItemHeaderMain}>
            <Text weight="black" className={classes.inlineCountTitle}>
              {name}
              {headerBadge}
            </Text>
            {commonness}
          </Stack>
        </Group>

        {headerAction}
      </Group>

      <div className={classes.alchemyItemBody}>{children}</div>

      <Group className={classes.stockBar} justify="space-between" wrap="nowrap">
        <Text className={classes.stockCount} data-has={hasStock ? "yes" : "no"}>
          {stockCount}
        </Text>

        <Group gap="sm" wrap="nowrap" justify="flex-end">
          {stockActions}
        </Group>
      </Group>
    </div>
  );
}
