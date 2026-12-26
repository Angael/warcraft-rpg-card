/**
 * Why: puts an item in a mount's bags or back in the backpack from its own row. One place to go and one piece: a
 * click does it. A stack or several mounts: a short menu.
 * Use in: GearRow, only when some companion has bags.
 */
import type { Bag } from "@/domain/companions/bags";
import { useCharacterStore } from "@/store/characterStore";
import type { GearItem } from "@/types/schemas";
import { IconButton, Menu, MenuItem, showToast } from "@/ui";
import { Backpack, PawPrint } from "lucide-react";
import { useState } from "react";

export function GearMove({
  item,
  name,
  bags,
}: {
  item: GearItem;
  name: string;
  bags: readonly Bag[];
}) {
  const moveGear = useCharacterStore((state) => state.moveGear);
  const [open, setOpen] = useState(false);
  const targets = [
    ...(item.carriedBy ? [{ id: null, label: "Do plecaka" }] : []),
    ...bags
      .filter((bag) => bag.along && bag.companionId !== item.carriedBy)
      .map((bag) => ({ id: bag.companionId, label: `Do juków: ${bag.name}` })),
  ];
  const [first] = targets;
  if (!first) return null;
  const Icon = item.carriedBy ? Backpack : PawPrint;

  const move = (target: typeof first, count?: number) => {
    moveGear([item.id], target.id, count);
    // The row leaves this list, so say where it went.
    showToast({
      id: "gear-moved",
      title: `${name}${count ? ` (${count} szt.)` : ""}`,
      message: target.label,
      autoClose: 2500,
    });
  };

  if (targets.length === 1 && item.count <= 1)
    return (
      <IconButton
        size="sm"
        tooltip={first.label}
        aria-label={`${first.label} (${name})`}
        onClick={() => move(first)}
      >
        <Icon size={15} />
      </IconButton>
    );
  const choices: { target: typeof first; count?: number; label: string }[] =
    targets.flatMap((target) =>
      item.count > 1
        ? [
            { target, label: `${target.label}, wszystkie ${item.count}` },
            { target, count: 1, label: `${target.label}, 1 sztuka` },
          ]
        : [{ target, label: target.label }],
    );
  return (
    <Menu
      opened={open}
      onChange={setOpen}
      placement="bottom-end"
      trigger={
        <IconButton
          size="sm"
          tooltip={open ? null : "Przełóż"}
          aria-label={`Przełóż: ${name}`}
        >
          <Icon size={15} />
        </IconButton>
      }
    >
      {choices.map(({ target, count, label }) => {
        const TargetIcon = target.id ? PawPrint : Backpack;
        return (
          <MenuItem
            key={label}
            leftSection={<TargetIcon size={15} />}
            onSelect={() => move(target, count)}
          >
            {label}
          </MenuItem>
        );
      })}
    </Menu>
  );
}
