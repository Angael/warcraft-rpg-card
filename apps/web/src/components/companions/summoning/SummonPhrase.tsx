/**
 * Words of an ability that call creatures („3 Sadzonki”): underlined, and a click opens what the handbook says of the
 * creature. It only tells; the creatures are called with the ability's own "use" button.
 * Use in: AbilityProse and AbilityQuest through `withSummons`. The phrases come from the handbook (domain/companions/summons).
 */
import { splitSummons, summonedCreatures } from "@/domain/companions/summons";
import { ChoiceList, PlainButton, Popover } from "@/ui";
import { EntryPreview } from "@/wiki/components/Entry";
import { entryHref } from "@/wiki/lib/kinds";
import { getEntry } from "@/wiki/lib/wikiIndex";
import type { AbilitySummon } from "@wrpg/handbook";
import { BookOpen } from "lucide-react";
import { Fragment, type ReactNode, useState } from "react";
import { Link } from "react-router";
import s from "./SummonPhrase.module.css";

function SummonPanel({ summon }: { summon: AbilitySummon }) {
  const creatures = summonedCreatures(summon);
  const [creatureId, setCreatureId] = useState(creatures[0]?.id ?? "");
  const like = creatures.find(({ id }) => id === creatureId)?.like;
  const entries = [creatureId, like ?? ""].flatMap((id) => getEntry(id) ?? []);
  return (
    <div className={s.panel}>
      {creatures.length > 1 ? (
        <ChoiceList
          aria-label="Kto ma przybyć"
          minColumnWidth={150}
          value={creatureId}
          onChange={setCreatureId}
          options={creatures.map(({ id, name }) => ({
            value: id,
            label: name,
          }))}
        />
      ) : null}
      {entries[0] ? (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: scrolls from the keyboard
        <section className={s.entry} aria-label={entries[0].name} tabIndex={0}>
          {entries.map((entry) => (
            <EntryPreview key={entry.id} entry={entry} />
          ))}
        </section>
      ) : null}
      <Link className={s.wiki} to={entryHref(creatureId)}>
        <BookOpen size={14} aria-hidden />
        Cały wpis w podręczniku
      </Link>
    </div>
  );
}

export function SummonPhrase({ summon }: { summon: AbilitySummon }) {
  return (
    <Popover
      title="Przywołanie"
      width={430}
      trigger={<PlainButton className={s.phrase}>{summon.text}</PlainButton>}
    >
      <SummonPanel summon={summon} />
    </Popover>
  );
}

/** `render` for texts of one ability, given one after another: the first mention of each phrase opens its creatures. */
export const withSummons = (
  summons: readonly AbilitySummon[] | undefined,
  render: (text: string) => ReactNode,
) => {
  if (!summons?.length) return render;
  const waiting = [...summons];
  return (text: string): ReactNode =>
    splitSummons(text, waiting).map((part, i) => (
      <Fragment key={i}>
        {typeof part === "string" ? (
          render(part)
        ) : (
          <SummonPhrase summon={part} />
        )}
      </Fragment>
    ));
};
