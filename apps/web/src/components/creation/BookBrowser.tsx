/**
 * Why: what the new character can do and learn, before it exists: the abilities it starts with, every
 * book it can buy from (by circle, with prices and closed circles) and the books its path and talents
 * can open later. Picking an ability shows its card with this character's numbers.
 * Use in: the wizard's summary step. Read only: abilities are bought on the finished sheet.
 */
import { AbilityCard } from "@/components/abilities/AbilityCard";
import type { AbilityListItem } from "@/components/abilities/AbilityList";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { pathOptionName } from "@/components/tabs/classTab/PathOptionCard";
import {
  type BookOffer,
  abilityBookInputOf,
  buildAbilityBook,
  circleLabel,
} from "@/domain/abilities/abilityBook";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { laterBooks } from "@/domain/abilities/laterBooks";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { formatPu } from "@/lib/formatPu";
import type { FormulaValues } from "@/lib/formula";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { Character } from "@/types/character";
import { PlainButton, Sheet, Tabs, Text } from "@/ui";
import { stripLinks } from "@wrpg/handbook";
import { BookOpen, Lock, Sparkles } from "lucide-react";
import { memo, useMemo, useState } from "react";
import s from "./BookBrowser.module.css";

interface Row extends AbilityListItem {
  /** "1 PU", "masz". */
  aside?: string;
}
interface RowGroup {
  key: string;
  title?: string;
  note?: string;
  closed?: boolean;
  rows: Row[];
}

const offerRow =
  (owned: ReadonlyMap<string | undefined, AbilityListItem>) =>
  ({ ability, price }: BookOffer): Row => {
    const own = owned.get(ability.id);
    return own
      ? { ...own, aside: "masz" }
      : {
          key: ability.id,
          index: -1,
          ability: resolveAbility({ abilityId: ability.id, bought: false }),
          aside: `${formatPu(price)} PU`,
        };
  };

const buildShelves = (character: Character) => {
  const derived = deriveCharacter(character);
  const start = buildAbilityItems(character.abilities.abilities, derived);
  const toRow = offerRow(
    new Map(start.map((item) => [item.ability.abilityId, item])),
  );
  const input = abilityBookInputOf(character, derived);
  const books = buildAbilityBook(input).map(({ schoolId, name, circles }) => ({
    schoolId,
    name,
    groups: circles.map(({ circle, note, offers }): RowGroup => {
      const closed = offers.every(({ state }) => state.kind === "locked");
      return {
        key: String(circle),
        title: circle ? circleLabel(circle) : undefined,
        closed,
        note: closed
          ? note
            ? stripLinks(note)
            : "Na razie zamknięty."
          : undefined,
        rows: offers.map(toRow),
      };
    }),
  }));
  const later = laterBooks(
    character.classId,
    character.pathId ?? "",
    books.map(({ schoolId }) => schoolId),
  );
  const all = later.length ? buildAbilityBook(input, "all") : [];
  const laterGroups = later.flatMap(({ schoolId, openedBy }): RowGroup[] => {
    const book = all.find((section) => section.schoolId === schoolId);
    if (!book) return [];
    return [
      {
        key: schoolId,
        title: book.name,
        closed: true,
        note: `Otworzy ją: ${openedBy
          .map(
            ({ entryId, level }) =>
              `${pathOptionName(entryId)} (${level} poziom)`,
          )
          .join(", ")}`,
        rows: book.circles.flatMap(({ offers }) => offers.map(toRow)),
      },
    ];
  });
  return { start, books, laterGroups };
};

function Shelf({
  groups,
  values,
}: {
  groups: readonly RowGroup[];
  values: FormulaValues | null;
}) {
  const narrow = useMediaQuery("(max-width: 992px)");
  const [pickedKey, setPickedKey] = useState<string>();
  const rows = groups.flatMap((group) => group.rows);
  const picked = rows.find(({ key }) => key === pickedKey);
  const shown = picked ?? (narrow ? undefined : rows[0]);
  const card = shown ? (
    <AbilityCard
      key={shown.key}
      abilityIndex={-1}
      ability={shown.ability}
      derived={shown.derived}
      quest={shown.quest}
      values={values}
      variant="battle"
      readOnly
    />
  ) : null;
  return (
    <div className={s.shelf}>
      <div className={s.list}>
        {groups.map(({ key, title, note, closed, rows: inGroup }) => (
          <section key={key} aria-label={title}>
            {title ? (
              <h4 className={s.group}>
                {closed ? <Lock size={14} aria-hidden /> : null}
                {title}
              </h4>
            ) : null}
            {note ? (
              <Text size="sm" color="muted" className={s.note}>
                {note}
              </Text>
            ) : null}
            <ul className={s.rows}>
              {inGroup.map(({ key: rowKey, ability, aside }) => (
                <li key={rowKey}>
                  <PlainButton
                    className={s.row}
                    aria-pressed={shown?.key === rowKey}
                    onClick={() => setPickedKey(rowKey)}
                  >
                    <span className={s.rowName}>{ability.name}</span>
                    <span className={s.rowMeta}>
                      {ability.isPassive ? "pasywna" : "aktywna"}
                    </span>
                    {aside ? <span className={s.aside}>{aside}</span> : null}
                  </PlainButton>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {narrow ? (
        <Sheet
          opened={Boolean(picked)}
          onClose={() => setPickedKey(undefined)}
          title={picked?.ability.name}
        >
          {card}
        </Sheet>
      ) : (
        <div className={s.card}>{card}</div>
      )}
    </div>
  );
}

export const BookBrowser = memo(function BookBrowser({
  character,
}: {
  character: Character;
}) {
  const { start, books, laterGroups } = useMemo(
    () => buildShelves(character),
    [character],
  );
  const values = useMemo(() => formulaValuesOf(character), [character]);
  return (
    <Tabs
      aria-label="Zdolności i księgi"
      tabs={[
        {
          value: "start",
          label: "Masz na start",
          icon: <Sparkles size={16} />,
          content: (
            <Shelf groups={[{ key: "start", rows: start }]} values={values} />
          ),
        },
        ...books.map(({ schoolId, name, groups }) => ({
          value: schoolId as string,
          label: name,
          icon: <BookOpen size={16} />,
          content: <Shelf groups={groups} values={values} />,
        })),
        ...(laterGroups.length
          ? [
              {
                value: "later",
                label: "Do otwarcia później",
                icon: <Lock size={16} />,
                content: <Shelf groups={laterGroups} values={values} />,
              },
            ]
          : []),
      ]}
    />
  );
});
