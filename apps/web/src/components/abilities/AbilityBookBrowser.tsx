/**
 * Why: the buy book (#35): the character's ability books as chips, a search over all of them, and
 * the chosen book's abilities by circle (with the book's circle notes) as offer cards. Data comes in
 * ready (domain/abilities/abilityBook.ts: handbook index + engine book access), so this only lays
 * it out and filters.
 * Use in: AbilityEditorModal. Keep out: store access, access rules.
 */
import { BookOfferCard } from "@/components/abilities/BookOfferCard";
import {
  type BookSection,
  circleLabel,
} from "@/domain/abilities/abilityBook";
import { fuzzySearch } from "@/lib/fuzzy";
import { Chip, EmptyState, SimpleGrid, Stack, Text, TextInput } from "@/ui";
import { BookOpen, Search } from "lucide-react";
import { useMemo, useState } from "react";
import s from "./AbilityBookBrowser.module.css";

const formatPu = (value: number) => String(value).replace(".", ",");

export interface AbilityBookBrowserProps {
  sections: BookSection[];
  remainingPu: number;
  onBuy: (abilityId: string) => void;
}

export function AbilityBookBrowser({
  sections,
  remainingPu,
  onBuy,
}: AbilityBookBrowserProps) {
  const [query, setQuery] = useState("");
  const [hideOwned, setHideOwned] = useState(false);
  const [bookId, setBookId] = useState<string | undefined>(
    sections[0]?.schoolId,
  );
  const searching = query.trim().length > 0;

  const shown = useMemo(() => {
    const base = searching
      ? sections
      : sections.filter((section) => section.schoolId === bookId);
    return base
      .map((section) => ({
        ...section,
        circles: section.circles
          .map((circle) => {
            const offers = circle.offers.filter(
              (offer) => !hideOwned || offer.state.kind !== "owned",
            );
            return {
              ...circle,
              offers: searching
                ? fuzzySearch(offers, query.trim(), (offer): [string, string] => [
                    offer.ability.name,
                    offer.ability.description,
                  ])
                : offers,
            };
          })
          .filter((circle) => circle.offers.length > 0),
      }))
      .filter((section) => section.circles.length > 0);
  }, [sections, bookId, hideOwned, query, searching]);

  if (sections.length === 0)
    return (
      <EmptyState
        icon={<BookOpen size={20} />}
        title="Brak ksiąg"
      >
        Postać nie ma dostępu do żadnej księgi zdolności.
      </EmptyState>
    );

  return (
    <div className={s.root}>
      <div className={s.toolbar}>
        <TextInput
          className={s.search}
          placeholder="Szukaj we wszystkich księgach…"
          aria-label="Szukaj zdolności"
          leftSection={<Search size={14} />}
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
        <Chip active={hideOwned} onClick={() => setHideOwned(!hideOwned)}>
          Ukryj posiadane
        </Chip>
        <Chip label="Wolne PU" tone={remainingPu > 0 ? "accent" : "neutral"}>
          {formatPu(remainingPu)}
        </Chip>
      </div>
      {searching ? null : (
        <div className={s.books} role="group" aria-label="Księgi">
          {sections.map((section) => (
            <Chip
              key={section.schoolId}
              active={section.schoolId === bookId}
              onClick={() => setBookId(section.schoolId)}
              tone={section.foreign ? "magic" : "accent"}
            >
              {section.name}
            </Chip>
          ))}
        </div>
      )}
      {shown.length === 0 ? (
        <EmptyState
          icon={<Search size={20} />}
          title="Nic nie znaleziono"
        >
          Zmień wyszukiwanie albo pokaż posiadane zdolności.
        </EmptyState>
      ) : (
        shown.map((section) => (
          <Stack key={section.schoolId} gap="md">
            {searching ? (
              <Text size="lg" weight="bold">
                {section.name}
              </Text>
            ) : null}
            {section.circles.map((circle) => (
              <section key={circle.circle} className={s.circle}>
                <div className={s.circleHead}>
                  <Text weight="semibold" uppercase size="sm">
                    {circle.circle ? circleLabel(circle.circle) : "Bez kręgu"}
                  </Text>
                  {circle.note ? (
                    <Text size="xs" color="muted" className={s.note}>
                      {circle.note}
                    </Text>
                  ) : null}
                </div>
                <SimpleGrid minColWidth={300} spacing="sm">
                  {circle.offers.map((offer) => (
                    <BookOfferCard
                      key={offer.ability.id}
                      offer={offer}
                      onBuy={onBuy}
                    />
                  ))}
                </SimpleGrid>
              </section>
            ))}
          </Stack>
        ))
      )}
    </div>
  );
}
