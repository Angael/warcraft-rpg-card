/**
 * Why: one item of the inventory. Every value is edited where it is shown: the fields look like text until they
 * get focus, so nothing opens and nothing moves. Bonuses written in the description are switches right where
 * they are written, and rolls that depend on the character show their result in place.
 * Use in: InventoryTile.
 */
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { BREWER_RULE, brewerRoll } from "@/domain/character/brewerStats";
import {
  inferArmorSlot,
  inferGearType,
  isOnCharacter,
  isWeapon,
} from "@/domain/character/gear";
import { targetsFor } from "@/domain/character/gearEffects";
import {
  heldReward,
  isMagicGear,
  magicalReward,
  shieldBlock,
} from "@/domain/character/gearFacts";
import type { Bag } from "@/domain/companions/bags";
import { parseBackpackNotes } from "@/lib/backpackNotes";
import { type FormulaValues, resolveFormulas } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import { ARMOR_SLOTS, type GearItem, type GearType } from "@/types/schemas";
import {
  Button,
  IconButton,
  Menu,
  MenuItem,
  NumberInput,
  PlainButton,
  TextPad,
  type TextPadMark,
  Textarea,
  closeToast,
  showToast,
} from "@/ui";
import type { GearRewardId } from "@wrpg/handbook";
import { ChevronDown, NotebookPen, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { GearBonus, SwitchChip } from "./GearBonus";
import { GearMove } from "./GearMove";
import s from "./GearRow.module.css";
import { GearTypeMenu } from "./GearTypeMenu";
import { ARMOR_SLOT_ICON } from "./gearTypes";

const SLOTS = Object.fromEntries(
  ARMOR_SLOTS.map((slot) => [slot, slot]),
) as Record<(typeof ARMOR_SLOTS)[number], string>;
const WEAPONS = { staff: "Kostur", hammer: "Młot", other: "Inna broń" };
const ARMORS = {
  cloth: "Tkanina",
  leather: "Skóra",
  light: "Lekki",
  plate: "Płytowy",
};
function KindMenu<K extends string>({
  label,
  value,
  options,
  icons,
  clearable,
  width,
  onChange,
}: {
  label: string;
  value?: K;
  options: Record<K, string>;
  width: number;
  clearable: boolean;
  icons?: Record<K, typeof ChevronDown>;
  onChange: (value: K | undefined) => void;
}) {
  const [open, setOpen] = useState(false);
  const name = value ? options[value] : label;
  return (
    <Menu
      opened={open}
      onChange={setOpen}
      width={width}
      offset={4}
      trigger={
        <PlainButton className={s.slot} aria-label={`${label}: ${name}`}>
          {name}
          <ChevronDown size={13} />
        </PlainButton>
      }
    >
      {(Object.keys(options) as K[]).map((k) => {
        const Icon: typeof ChevronDown | undefined = icons?.[k];
        return (
          <MenuItem
            key={k}
            leftSection={Icon ? <Icon size={16} /> : undefined}
            onSelect={() => onChange(k)}
          >
            {options[k]}
          </MenuItem>
        );
      })}
      {value && clearable ? (
        <MenuItem onSelect={() => onChange(undefined)}>Nie określono</MenuItem>
      ) : null}
    </Menu>
  );
}
/** Bonuses are switches in the text; a roll that depends on the character shows its result. */
function noteMarks(
  item: GearItem,
  notes: string,
  values: FormulaValues | null,
): TextPadMark[] {
  return parseBackpackNotes(notes, values).flatMap((token): TextPadMark[] => {
    const range = { start: token.start, end: token.end };
    if (token.kind === "bonus")
      // In a mount's bags it gives nothing, so there is nothing to switch.
      return targetsFor(token).length && isOnCharacter(item)
        ? [
            {
              ...range,
              tone: "magic",
              control: () => <GearBonus item={item} bonus={token} inline />,
            },
          ]
        : [];
    // A bare "STR" in a sentence is not a roll.
    if (
      token.kind !== "formula" ||
      !/\d/.test(token.segment.text) ||
      token.segment.text === token.segment.result
    )
      return [];
    return [
      {
        ...range,
        tone: "accent",
        display: token.segment.result,
        tooltip: (
          <FormulaBreakdown
            segment={token.segment}
            note={brewerRoll(item, [token]) ? BREWER_RULE : undefined}
          />
        ),
      },
    ];
  });
}

/** Damage with the character's numbers: "1d6+1/20 STR" → "1d6+2". */
const damageResult = (damage: string, values: FormulaValues | null) =>
  values
    ? resolveFormulas(damage, values)
        .map((part) => (part.type === "text" ? part.text : part.result))
        .join("")
    : damage;

export function GearRow({
  item,
  values,
  isNew = false,
  bags = [],
  rewards = [],
}: {
  item: GearItem;
  rewards?: readonly GearRewardId[];
  values: FormulaValues | null;
  /** Just added: scrolled into view and highlighted for a moment. */
  isNew?: boolean;
  /** Mounts' bags the item can be moved between. */
  bags?: readonly Bag[];
}) {
  const updateGear = useCharacterStore((state) => state.updateGear);
  const removeGear = useCharacterStore((state) => state.removeGear);
  const [notesOpen, setNotesOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const row = useRef<HTMLLIElement>(null);
  const notesField = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isNew) row.current?.scrollIntoView({ block: "nearest" });
  }, [isNew]);

  const { id, notes } = item;
  const reward = heldReward(item);
  const name = item.name.trim() || "Przedmiot bez nazwy";
  const marks = useCallback(
    (text: string) => noteMarks(item, text, values),
    [item, values],
  );
  const roll = values
    ? brewerRoll(item, parseBackpackNotes(notes, values))
    : null;
  const writeRoll = () => {
    notesField.current?.focus();
    if (roll) notesField.current?.setSelectionRange(roll.start, roll.end);
  };
  const showNotes = notes.trim() !== "" || notesOpen;

  const guess = inferGearType(item.name);
  const type =
    renaming && !item.typePicked && guess !== "other" ? guess : item.type;
  const setType = (next: GearType, typePicked?: boolean) =>
    updateGear(id, {
      type: next,
      ...(next !== "melee" && next !== "other" ? { rewardId: undefined } : {}),
      ...(typePicked ? { typePicked } : {}),
      ...(next === "armor"
        ? {
            slot: item.slot ?? inferArmorSlot(item.name),
            armorValue: item.armorValue ?? 0,
          }
        : {}),
    });

  const openNotes = () => {
    setNotesOpen(true);
    requestAnimationFrame(() => notesField.current?.focus());
  };
  const remove = () => {
    const { gear } = useCharacterStore.getState().character;
    const index = gear.findIndex((other) => other.id === id);
    removeGear(id);
    const toast = `gear-removed-${id}`;
    showToast({
      id: toast,
      title: `Usunięto: ${name}`,
      autoClose: 8000,
      message: (
        <Button
          size="compact-sm"
          variant="light"
          onClick={() => {
            useCharacterStore.getState().addGear(item, index);
            closeToast(toast);
          }}
        >
          Cofnij
        </Button>
      ),
    });
  };

  const damage = item.damage ?? "";
  const result = damageResult(damage, values);

  return (
    <li ref={row} className={s.row} data-new={isNew || undefined}>
      <GearTypeMenu
        type={type}
        slot={item.slot ?? inferArmorSlot(item.name)}
        itemName={name}
        extra={
          type !== "potion" ? (
            <>
              {reward ? (
                <MenuItem
                  onSelect={() => updateGear(id, { rewardId: undefined })}
                >
                  Odłącz premię • {handbookAbility(reward)?.name}
                </MenuItem>
              ) : type === "melee" || type === "other" ? (
                rewards.map((rewardId) => (
                  <MenuItem
                    key={rewardId}
                    onSelect={() => updateGear(id, { rewardId })}
                  >
                    Przypisz • {handbookAbility(rewardId)?.name}
                  </MenuItem>
                ))
              ) : null}
              {magicalReward(item) ? null : (
                <MenuItem
                  onSelect={() =>
                    updateGear(id, {
                      magical: !item.magical,
                      enchanted: undefined,
                    })
                  }
                >
                  {item.magical
                    ? "Usuń oznaczenie magiczne"
                    : "Oznacz jako magiczny"}
                </MenuItem>
              )}
              {isWeapon(type) ? (
                <MenuItem
                  onSelect={() =>
                    updateGear(id, {
                      enchanted: !item.enchanted,
                      magical: true,
                    })
                  }
                >
                  {item.enchanted
                    ? "Usuń zaklęcie"
                    : "Zaklęty z Księgi Zaklinania"}
                </MenuItem>
              ) : null}
            </>
          ) : null
        }
        onChange={(next) => setType(next, true)}
      />
      <Textarea
        variant="plain"
        minRows={1}
        className={`${s.field} ${s.name}`}
        aria-label={`Nazwa: ${name}`}
        placeholder="Nazwa przedmiotu"
        spellCheck={false}
        value={item.name}
        onFocus={() => setRenaming(true)}
        onBlur={() => {
          setRenaming(false);
          if (type !== item.type) setType(type);
        }}
        onChange={(event) =>
          updateGear(id, {
            name: event.currentTarget.value.replace(/\s*\n\s*/g, " "),
          })
        }
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          event.currentTarget.blur();
        }}
      />
      <label className={s.number} data-empty={item.count === 1 || undefined}>
        <span aria-hidden>×</span>
        <NumberInput
          variant="inline"
          aria-label={`Ilość: ${name}`}
          min={0}
          value={item.count}
          onChange={(count) => updateGear(id, { count })}
        />
      </label>
      <label className={s.number} data-empty={item.weight === 0 || undefined}>
        <NumberInput
          variant="inline"
          aria-label={`Waga sztuki: ${name}`}
          min={0}
          step={0.1}
          decimals={3}
          value={item.weight}
          onChange={(weight) => updateGear(id, { weight })}
        />
        <span aria-hidden>j</span>
      </label>
      <div className={s.actions} data-movable={bags.length > 0 || undefined}>
        {notes.trim() ? null : (
          <IconButton
            size="sm"
            tooltip={notesOpen ? "Ukryj opis" : "Opis i premie"}
            aria-label={`Opis i premie: ${name}`}
            aria-expanded={notesOpen}
            onClick={notesOpen ? () => setNotesOpen(false) : openNotes}
          >
            <NotebookPen size={15} />
          </IconButton>
        )}
        <GearMove item={item} name={name} bags={bags} />
        <IconButton
          size="sm"
          tooltip="Usuń"
          aria-label={`Usuń: ${name}`}
          onClick={remove}
        >
          <Trash2 size={15} />
        </IconButton>
      </div>
      <div className={s.details}>
        {isWeapon(item.type) ||
        ((item.magical || reward) && item.type === "other") ? (
          <div className={s.facts}>
            {isOnCharacter(item) ? (
              <SwitchChip
                label="W użyciu"
                enabled={!!item.inUse}
                onToggle={() => updateGear(id, { inUse: !item.inUse })}
              />
            ) : null}
            {item.type === "shield" ? (
              <label className={s.number}>
                <small>Blok</small>
                <NumberInput
                  variant="inline"
                  aria-label={`Blok: ${name}`}
                  min={0}
                  max={100}
                  value={shieldBlock(item)}
                  onChange={(blockChance) => updateGear(id, { blockChance })}
                />
                %
              </label>
            ) : null}
            {item.type === "melee" ? (
              <>
                <KindMenu
                  label="Broń"
                  value={item.weaponKind}
                  width={190}
                  clearable
                  options={WEAPONS}
                  onChange={(weaponKind) => updateGear(id, { weaponKind })}
                />
                <SwitchChip
                  label="Oburącz"
                  enabled={!!item.twoHanded}
                  onToggle={() =>
                    updateGear(id, { twoHanded: !item.twoHanded })
                  }
                />
              </>
            ) : null}
            {reward ? <small>{handbookAbility(reward)?.name}</small> : null}
            {item.enchanted ? (
              <small>Zaklęty</small>
            ) : isMagicGear(item) ? (
              <small>Magiczny</small>
            ) : null}
          </div>
        ) : null}
        {isWeapon(item.type) && (item.type !== "shield" || damage) ? (
          <div className={s.facts}>
            <small>Obrażenia</small>
            <Textarea
              variant="plain"
              minRows={1}
              className={`${s.field} ${s.damage}`}
              aria-label={`Obrażenia: ${name}`}
              placeholder="np. 1d6+1/20 STR"
              spellCheck={false}
              value={damage}
              onChange={(event) =>
                updateGear(id, {
                  damage: event.currentTarget.value.replaceAll("\n", ""),
                })
              }
            />
            {result !== damage ? <b>= {result}</b> : null}
          </div>
        ) : null}

        {item.type === "armor" ? (
          <div className={s.facts}>
            {isOnCharacter(item) ? (
              <SwitchChip
                label="Na sobie"
                enabled={!item.stowed}
                onToggle={() => updateGear(id, { stowed: !item.stowed })}
              />
            ) : null}
            <KindMenu
              label="Część ciała"
              value={item.slot}
              width={140}
              clearable={false}
              options={SLOTS}
              icons={ARMOR_SLOT_ICON}
              onChange={(slot) => updateGear(id, { slot })}
            />
            <KindMenu
              label="Rodzaj pancerza"
              value={item.armorKind}
              width={190}
              clearable
              options={ARMORS}
              onChange={(armorKind) => updateGear(id, { armorKind })}
            />
            {item.magical ? <small>Magiczny</small> : null}
            <label className={s.number}>
              <small>Pancerz</small>
              <NumberInput
                variant="inline"
                aria-label={`Pancerz: ${name}`}
                min={0}
                step={0.5}
                decimals={2}
                value={item.armorValue ?? 0}
                onChange={(armorValue) => updateGear(id, { armorValue })}
              />
            </label>
          </div>
        ) : null}

        {showNotes ? (
          <TextPad
            ref={notesField}
            variant="inline"
            className={`${s.field} ${s.notes}`}
            label={`Opis: ${name}`}
            hideLabel
            minRows={1}
            placeholder="Opis albo premia, np. +2 STR"
            value={notes}
            marks={marks}
            onChange={(next, caret) => updateGear(id, { notes: next }, caret)}
          />
        ) : null}
        {roll ? (
          <p className={s.brewer}>
            Policzone z twojego {roll.characteristic}, a liczy się{" "}
            {roll.characteristic} alchemika.{" "}
            <PlainButton
              className={s.write}
              aria-label={`Wpisz wynik alchemika: ${name}`}
              onClick={writeRoll}
            >
              Wpisz jego wynik
            </PlainButton>
          </p>
        ) : null}
      </div>
    </li>
  );
}
