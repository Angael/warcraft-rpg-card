/**
 * Why: "5 / 12 j" of a bag, red when it is too heavy for the mount. One wording everywhere.
 * Use in: InventoryTile and CompanionCard.
 */
import type { Bag } from "@/domain/companions/bags";
import { decimal } from "@/lib/decimal";
import { Text } from "@/ui";

export function BagLoad({ bag }: { bag: Bag }) {
  return (
    <Text
      as="span"
      size="xs"
      weight="semibold"
      color={bag.over ? "danger" : "muted"}
    >
      {decimal(bag.load)}
      {bag.capacity === null ? " j" : ` / ${bag.capacity} j`}
      {bag.over ? `, za ciężko o ${decimal(bag.over)} j` : ""}
    </Text>
  );
}
