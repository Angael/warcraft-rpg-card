/**
 * Words of an ability that call creatures („3 Sadzonki”): underlined, and a click opens what the handbook says of the
 * creature. On the player's own sheet it is called from there, in the number the rule gives.
 * Use in: AbilityProse and AbilityQuest through `withSummons`. The phrases come from the handbook (domain/companions/summons).
 */
import { BonesSelect } from "@/components/companions/IdentityFields";
import { UNDEAD_MOUNT_ID } from "@/domain/companions/creatureCatalog";
import {
  rollDice,
  splitSummons,
  summonCount,
  summonedCreatures,
} from "@/domain/companions/summons";
import { useCharacterStore } from "@/store/characterStore";
import { Button, ChoiceList, NumberStepper, PlainButton, Popover } from "@/ui";
import { EntryPreview } from "@/wiki/components/Entry";
import { entryHref } from "@/wiki/lib/kinds";
import { getEntry } from "@/wiki/lib/wikiIndex";
import type { AbilitySummon } from "@wrpg/handbook";
import { BookOpen, Dices, Sparkles } from "lucide-react";
import { Fragment, type ReactNode, useRef, useState } from "react";
import { Link } from "react-router";
import s from "./SummonPhrase.module.css";
import { summon as callToSheet } from "./summoning";

/** More than any rule gives; a longer row of creatures is a slip of the finger. */
const MOST = 12;

function SummonPanel({
  summon,
  canSummon,
  onCall,
}: {
  summon: AbilitySummon;
  canSummon: boolean;
  onCall: (creatureId: string, count: number, bones?: string) => void;
}) {
  const level = useCharacterStore((state) => state.character.experience.level);
  const companions = useCharacterStore((state) => state.character.companions);
  const rule = summonCount(summon, level);
  const creatures = summonedCreatures(summon);
  const [creatureId, setCreatureId] = useState(creatures[0]?.id ?? "");
  const [count, setCount] = useState(rule.count);
  const [bones, setBones] = useState<string>();
  const entry = getEntry(creatureId);
  const present = companions.filter(
    (companion) => companion.active && companion.creatureId === creatureId,
  ).length;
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
      {entry ? (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: scrolls from the keyboard
        <section className={s.entry} aria-label={entry.name} tabIndex={0}>
          <EntryPreview entry={entry} />
        </section>
      ) : null}
      <Link className={s.wiki} to={entryHref(creatureId)}>
        <BookOpen size={14} aria-hidden />
        Cały wpis w podręczniku
      </Link>
      {canSummon ? (
        <footer className={s.call}>
          {creatureId === UNDEAD_MOUNT_ID ? (
            <BonesSelect value={bones} onChange={setBones} />
          ) : null}
          <div className={s.row}>
            <NumberStepper
              label="Ile istot"
              min={1}
              max={MOST}
              value={count}
              onChange={setCount}
            />
            {rule.dice ? (
              <Button
                variant="light"
                leftSection={<Dices size={16} />}
                onClick={() => setCount(rollDice(rule.dice!))}
              >
                Rzuć {rule.dice}
              </Button>
            ) : null}
            <Button
              className={s.main}
              leftSection={<Sparkles size={16} />}
              onClick={() => onCall(creatureId, count, bones)}
            >
              Przywołaj
            </Button>
          </div>
          {present ? (
            <p className={s.present}>
              Teraz przy tobie: {present}. Nowe istoty dołączą do nich.
            </p>
          ) : null}
        </footer>
      ) : null}
    </div>
  );
}

export function SummonPhrase({
  summon,
  canSummon = false,
}: { summon: AbilitySummon; canSummon?: boolean }) {
  const phrase = useRef<HTMLSpanElement>(null);
  return (
    <Popover
      title="Przywołanie"
      width={430}
      trigger={
        <PlainButton className={s.phrase}>
          <span ref={phrase}>{summon.text}</span>
        </PlainButton>
      }
    >
      {(close) => (
        <SummonPanel
          summon={summon}
          canSummon={canSummon}
          onCall={(creatureId, count, bones) => {
            const creature = summonedCreatures(summon).find(
              ({ id }) => id === creatureId,
            );
            const box = phrase.current?.getBoundingClientRect();
            if (!creature || !box) return;
            close();
            callToSheet(
              creature,
              count,
              { x: box.left + box.width / 2, y: box.top + box.height / 2 },
              bones,
            );
          }}
        />
      )}
    </Popover>
  );
}

/** `render` for texts of one ability, given one after another: the first mention of each phrase calls its creatures. */
export const withSummons = (
  summons: readonly AbilitySummon[] | undefined,
  canSummon: boolean | undefined,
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
          <SummonPhrase summon={part} canSummon={canSummon} />
        )}
      </Fragment>
    ));
};
