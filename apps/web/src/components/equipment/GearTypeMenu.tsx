/**
 * Why: the type of an item as an icon that can be clicked to change it.
 * Use in: GearRow (icon) and GearAdd (icon with the name of the guessed type).
 */
import { type ArmorSlot, GEAR_TYPES, type GearType } from "@/types/schemas";
import { Menu, MenuDivider, MenuItem, PlainButton } from "@/ui";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import s from "./GearTypeMenu.module.css";
import { GEAR_TYPE_INFO, gearIcon } from "./gearTypes";

export function GearTypeMenu({
  type,
  slot,
  onChange,
  withLabel = false,
  itemName,
  extra,
}: {
  type: GearType;
  /** Armour: the body part picks the icon. */
  slot?: ArmorSlot;
  onChange: (type: GearType) => void;
  withLabel?: boolean;
  itemName?: string;
  extra?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { label } = GEAR_TYPE_INFO[type];
  const Icon = gearIcon({ type, slot });
  return (
    <Menu
      opened={open}
      onChange={setOpen}
      width={200}
      offset={4}
      trigger={
        <PlainButton
          className={s.trigger}
          data-labelled={withLabel || undefined}
          aria-label={`Typ${itemName ? ` (${itemName})` : ""}: ${label}`}
        >
          <Icon size={17} aria-hidden />
          {withLabel ? (
            <>
              <span>{label}</span>
              <ChevronDown size={13} aria-hidden />
            </>
          ) : null}
        </PlainButton>
      }
    >
      {extra ? (
        <>
          {extra}
          <MenuDivider />
        </>
      ) : null}
      {GEAR_TYPES.map((option) => {
        const { label: name, icon: OptionIcon } = GEAR_TYPE_INFO[option];
        return (
          <MenuItem
            key={option}
            leftSection={<OptionIcon size={16} />}
            onSelect={() => onChange(option)}
          >
            {name}
          </MenuItem>
        );
      })}
    </Menu>
  );
}
