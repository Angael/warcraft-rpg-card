/**
 * Why: the ability editor: the character's books and owned abilities as a Finder (groups by book and
 * circle, marks for bought/granted/locked) with the selected ability beside it, where it is bought,
 * removed or annotated. It stays open through changes. Custom abilities (e.g. from the GM) are
 * written in the same place. A wide Dialog on desktop; on touch layouts a Sheet that shows the list
 * or the ability, keeping the list's scroll.
 * Use in: the character sheet's ability manager (AbilitiesTable).
 * Keep out: book access rules (domain/abilities/abilityBook.ts), list building
 * (abilityEditorEntries.ts) and stored-shape rules (editor.ts).
 */
import { AbilityDetail } from "@/components/abilities/AbilityDetail";
import { CustomAbilityForm } from "@/components/abilities/CustomAbilityForm";
import {
  OWNERSHIP,
  OwnershipMark,
} from "@/components/abilities/OwnershipBadge";
import {
  type EditorEntry,
  type EditorFilter,
  buildEditorGroups,
  countEntries,
  filterEditorGroups,
} from "@/components/abilities/abilityEditorEntries";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import {
  type BookOffer,
  abilityBookInputOf,
  buildAbilityBook,
} from "@/domain/abilities/abilityBook";
import {
  type AbilityDraft,
  catalogAbility,
  createEmptyAbilityDraft,
  toAbilityDraft,
  toStoredCustomAbility,
} from "@/domain/abilities/editor";
import { abilityPoolViews } from "@/lib/abilityPoolViews";
import { formatPu } from "@/lib/formatPu";
import {
  calculateAbilityPuPools,
  calculateComputedPUSpending,
} from "@/lib/puSpending";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import {
  Button,
  Card,
  Dialog,
  EmptyState,
  FactStrip,
  Finder,
  type FinderGroup,
  type FinderOptionProps,
  FinderRow,
  Group,
  Readout,
  Segmented,
  Select,
  Sheet,
  Stack,
  Switch,
  Title,
  Tooltip,
} from "@/ui";
import { ArrowLeft, Plus, TriangleAlert } from "lucide-react";
import { type ReactNode, memo, useMemo, useState } from "react";
import s from "./AbilityEditorModal.module.css";

interface AbilityEditorModalProps {
  opened: boolean;
  /** Open straight on this custom ability's form; saving or cancelling closes the editor. */
  editingIndex: number | null;
  onClose: () => void;
}

const FILTERS: { value: EditorFilter; label: string }[] = [
  { value: "all", label: "Wszystkie" },
  { value: "owned", label: "Posiadane" },
  { value: "available", label: "Do wykupienia" },
];

const entryKey = (entry: EditorEntry) => entry.key;

const rowMeta = ({ ability, catalog, ownership, offer, lostBy }: EditorEntry) =>
  [
    catalog?.activation ?? (ability.isPassive ? "pasywna" : "aktywna"),
    ownership
      ? OWNERSHIP[ownership].label.toLocaleLowerCase("pl")
      : offer?.state.kind === "locked" && !lostBy.length
        ? offer.state.reason
        : undefined,
    lostBy.length ? "utracona" : undefined,
  ]
    .filter(Boolean)
    .join(" · ");

/** Right side of a row that can be bought: warning sign, price, what a pool pays. */
function OfferPrice({ offer }: { offer: BookOffer }) {
  const open = offer.state.kind === "open";
  const warning =
    open && offer.unmet.length
      ? `Niespełnione wymagania: ${offer.unmet.map(({ text }) => text).join("; ")}`
      : undefined;
  return (
    <span className={s.price}>
      {warning ? (
        <Tooltip label={warning}>
          <span role="img" aria-label={warning} className={s.warning}>
            <TriangleAlert size={14} aria-hidden />
          </span>
        </Tooltip>
      ) : null}
      <span className={s.priceText}>
        {formatPu(offer.price)} PU
        {open && offer.generalPrice < offer.price ? (
          <span className={s.fromPool}>
            z puli: {formatPu(offer.price - offer.generalPrice)}
          </span>
        ) : null}
      </span>
    </span>
  );
}

export const AbilityEditorModal = memo(function AbilityEditorModal({
  opened,
  ...props
}: AbilityEditorModalProps) {
  // Mounted per opening: search, selection and drafts start fresh.
  return opened ? <AbilityEditor {...props} /> : null;
});

/** The form open in place of the detail: a new custom ability (index null) or an owned one. */
type FormState = { index: number | null; draft: AbilityDraft };

function AbilityEditor({
  editingIndex,
  onClose,
}: Omit<AbilityEditorModalProps, "opened">) {
  const character = useCharacterStore((state) => state.character);
  const addAbility = useCharacterStore((state) => state.addAbility);
  const updateAbility = useCharacterStore((state) => state.updateAbility);
  const removeAbility = useCharacterStore((state) => state.removeAbility);
  const setAbilityNote = useCharacterStore((state) => state.setAbilityNote);
  const derived = useDerivedCharacter();
  const wide = useMediaQuery("(min-width: 1024px)");
  const abilities = character.abilities.abilities;

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<EditorFilter>("all");
  const [allBooks, setAllBooks] = useState(false);
  const [bookId, setBookId] = useState("");
  const [pickedKey, setPickedKey] = useState<string>();
  const [form, setForm] = useState<FormState | null>(() => {
    const ability = editingIndex === null ? undefined : abilities[editingIndex];
    return ability
      ? { index: editingIndex, draft: toAbilityDraft(ability) }
      : null;
  });

  const paidPu = useMemo(
    () =>
      new Map(
        calculateComputedPUSpending(character, derived).details.abilities.map(
          (line) => [line.abilityKey, line.paidCost],
        ),
      ),
    [character, derived],
  );
  const bookInput = useMemo(
    () => abilityBookInputOf(character, derived),
    [character, derived],
  );
  const { remainingPu } = bookInput;
  const pools = useMemo(
    () => abilityPoolViews(calculateAbilityPuPools(character, derived)),
    [character, derived],
  );
  const groups = useMemo(
    () =>
      buildEditorGroups(
        buildAbilityBook(bookInput, allBooks ? "all" : "character"),
        buildAbilityItems(abilities, derived),
        derived,
      ),
    [bookInput, derived, abilities, allBooks],
  );
  const books = groups.filter((group) => group.schoolId && group.level === 1);
  // A book lost while the editor is open falls back to all of them.
  const book = books.some((group) => group.schoolId === bookId) ? bookId : "";
  const inBook = useMemo(
    () => (book ? groups.filter((group) => group.schoolId === book) : groups),
    [groups, book],
  );
  const shown = useMemo(
    () => filterEditorGroups(inBook, filter, query.trim()),
    [inBook, filter, query],
  );
  const finderGroups = useMemo(
    () =>
      shown.map(
        (group): FinderGroup<EditorEntry> => ({
          key: group.key,
          title: group.title,
          note: group.note,
          level: group.level,
          aside: (
            <span aria-label={`posiadane ${group.owned} z ${group.total}`}>
              {group.owned}/{group.total}
            </span>
          ),
          items: group.entries,
        }),
      ),
    [shown],
  );

  // Looked up in the unfiltered list, so an ability bought or removed under a filter stays open.
  const picked = pickedKey
    ? groups.flatMap((group) => group.entries).find((e) => e.key === pickedKey)
    : undefined;
  const selected =
    picked ??
    (wide
      ? shown.find((group) => group.entries.length)?.entries[0]
      : undefined);

  const select = (entry: EditorEntry) => {
    setForm(null);
    setPickedKey(entry.key);
  };
  const buy = (entry: EditorEntry) => {
    setPickedKey(entry.key);
    addAbility(catalogAbility(entry.key));
  };
  const remove = (entry: EditorEntry) => {
    if (!entry.item) return;
    // One click undoes a purchase; ask only when something can't be had back by buying it again.
    const recoverable =
      (entry.offer?.state.kind === "open" && entry.ownership !== "legacy") ||
      entry.ownership === "granted";
    if (
      (!recoverable || entry.ability.helperNote) &&
      !window.confirm(
        `Czy na pewno chcesz usunąć "${entry.ability.name || "tę zdolność"}"?`,
      )
    )
      return;
    setPickedKey(entry.offer ? entry.key : undefined);
    removeAbility(entry.item.index);
  };
  const closeForm = () => {
    if (editingIndex !== null) onClose();
    else setForm(null);
  };
  const saveForm = ({ index, draft }: FormState) => {
    if (index === null) {
      addAbility(toStoredCustomAbility(draft));
      // buildAbilityItems' key of the row just added.
      setPickedKey(`custom-${abilities.length}`);
    } else updateAbility(index, toStoredCustomAbility(draft, abilities[index]));
    closeForm();
  };

  let detail: ReactNode = null;
  if (form)
    detail = (
      <Card padding="lg">
        <Stack gap="md">
          <Title order={3}>
            {form.index === null
              ? "Nowa własna zdolność"
              : "Edytuj własną zdolność"}
          </Title>
          <CustomAbilityForm
            draft={form.draft}
            onChange={(draft) => setForm({ ...form, draft })}
          />
          <Group justify="flex-end" wrap="wrap">
            <Button variant="default" onClick={closeForm}>
              Anuluj
            </Button>
            <Button
              onClick={() => saveForm(form)}
              disabled={!form.draft.name.trim()}
            >
              Zapisz
            </Button>
          </Group>
        </Stack>
      </Card>
    );
  else if (selected) {
    const { item, ability } = selected;
    detail = (
      <AbilityDetail
        key={selected.key}
        entry={selected}
        paidPu={
          item
            ? (paidPu.get(ability.abilityId ?? `custom:${item.index}`) ?? 0)
            : 0
        }
        onBuy={() => buy(selected)}
        onRemove={() => remove(selected)}
        onEdit={() => {
          const stored = item ? abilities[item.index] : undefined;
          if (item && stored)
            setForm({ index: item.index, draft: toAbilityDraft(stored) });
        }}
        onNoteSave={(note) => {
          if (item) setAbilityNote(item.index, ability.abilityId, note);
        }}
      />
    );
  } else if (wide) detail = <EmptyState>Wybierz zdolność z listy.</EmptyState>;

  const finder = (
    <Finder
      fill
      query={query}
      onQueryChange={(value) => {
        setQuery(value);
        setPickedKey(undefined);
      }}
      searchLabel="Szukaj zdolności"
      placeholder="Szukaj…"
      searchAside={
        <Select
          aria-label="Księga"
          className={s.book}
          value={book}
          active={Boolean(book)}
          onChange={(value) => {
            setBookId(value);
            setPickedKey(undefined);
          }}
          options={[
            { value: "", label: "Wszystkie księgi" },
            ...books.map(({ schoolId = "", title }) => ({
              value: schoolId,
              label: title,
            })),
          ]}
        />
      }
      filters={
        <Stack gap="xs">
          <Segmented
            aria-label="Pokaż zdolności"
            size="sm"
            fullWidth
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setPickedKey(undefined);
            }}
            options={FILTERS.map(({ value, label }) => ({
              value,
              label,
              count: countEntries(inBook, value),
            }))}
          />
          <Group justify="space-between" gap="xs" wrap="wrap">
            <Button
              variant="subtle"
              size="compact-sm"
              leftSection={<Plus size={14} />}
              onClick={() =>
                setForm({ index: null, draft: createEmptyAbilityDraft() })
              }
            >
              Dodaj własną
            </Button>
            <Switch
              label="Wszystkie księgi i kręgi"
              checked={allBooks}
              onChange={(event) => {
                setAllBooks(event.currentTarget.checked);
                setBookId("");
                setPickedKey(undefined);
              }}
            />
          </Group>
        </Stack>
      }
      groups={finderGroups}
      getKey={entryKey}
      selectedKey={wide && !form ? selected?.key : undefined}
      selectInPlace={wide}
      onActiveChange={wide ? select : undefined}
      onActivate={select}
      empty={<EmptyState size="sm">Brak pasujących zdolności.</EmptyState>}
      renderItem={(entry, option: FinderOptionProps) => (
        <FinderRow
          {...option}
          {...(wide ? {} : { onClick: () => select(entry) })}
          className={
            !entry.ownership && entry.offer?.state.kind === "locked"
              ? s.locked
              : undefined
          }
          leading={<OwnershipMark entry={entry} />}
          title={entry.ability.name || "Zdolność bez nazwy"}
          meta={rowMeta(entry)}
          trailing={
            !entry.ownership && entry.offer ? (
              <OfferPrice offer={entry.offer} />
            ) : undefined
          }
        />
      )}
      detail={wide ? detail : undefined}
    />
  );

  const poolReadouts = pools.map(({ label, remaining, total }) => (
    <Readout
      key={label}
      inline
      size="sm"
      label={`Pula: ${label}`}
      value={formatPu(remaining)}
      amount={remaining}
      max={total}
      maxLabel={formatPu(total)}
      tone={remaining > 0 ? "magic" : "neutral"}
    />
  ));
  const freeReadout = (
    <Readout
      inline
      size="sm"
      label="Wolne PU"
      value={formatPu(remainingPu)}
      tone={remainingPu > 0 ? "accent" : "neutral"}
    />
  );
  const poolStrip = pools.length ? <FactStrip>{poolReadouts}</FactStrip> : null;
  const overlay = {
    opened: true,
    onClose,
    title: "Edycja zdolności",
    headerAside: freeReadout,
  };
  if (wide)
    return (
      <Dialog
        {...overlay}
        headerAside={
          <FactStrip>
            {poolReadouts}
            {freeReadout}
          </FactStrip>
        }
        size="xl"
        className={s.dialog}
      >
        {finder}
      </Dialog>
    );
  return (
    <Sheet {...overlay} className={s.sheet}>
      <div className={s.sheetBody}>
        {poolStrip}
        <div className={s.stack}>
          <div className={s.layer} data-covered={detail ? true : undefined}>
            {finder}
          </div>
          {detail ? (
            <div className={s.layer}>
              <Stack gap="sm">
                {form ? null : (
                  <Button
                    variant="subtle"
                    leftSection={<ArrowLeft size={15} />}
                    style={{ alignSelf: "flex-start" }}
                    onClick={() => setPickedKey(undefined)}
                  >
                    Wróć do listy
                  </Button>
                )}
                {detail}
              </Stack>
            </div>
          ) : null}
        </div>
      </div>
    </Sheet>
  );
}
