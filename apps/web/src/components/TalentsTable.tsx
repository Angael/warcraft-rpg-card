/**
 * Why: the class tab's talent levels (5, 10, 15, 20, 25) from the handbook: per reached level the
 * picked talent (one from the class tree or, for Tarczownik/Grzybomanta, the path's tree), with a
 * dialog to pick or change it. Saved as handbook talent ids (`character.talentIds`); open levels
 * are derived from the level (domain/engine/progression.ts).
 * Use in: components/tabs/ClassTab.tsx.
 * Keep out: talent rules (derive) and the option card (tabs/classTab/PathOptionCard.tsx).
 */
import { PathDecisionModal } from "@/components/tabs/classTab/PathDecisionModal";
import { PathLevelCard } from "@/components/tabs/classTab/PathLevelCard";
import { pickSlotsOf } from "@/components/tabs/classTab/grantSummary";
import {
  setTalentPick as draftTalentPick,
  walkCharacter,
} from "@/domain/character/grantPicks";
import {
  grantedPathOptionIds,
  talentLevelsOf,
  talentPickAt,
} from "@/domain/engine/progression";
import { useCharacterStore } from "@/store/characterStore";
import { SimpleGrid, Stack, Text } from "@/ui";
import { memo, useMemo, useState } from "react";

export const TalentsTable = memo(function TalentsTable() {
  const character = useCharacterStore((state) => state.character);
  const setTalentPick = useCharacterStore((state) => state.setTalentPick);
  const [openLevel, setOpenLevel] = useState<number | null>(null);

  const level = character.experience.level;
  const talentLevels = useMemo(
    () =>
      talentLevelsOf(
        character.classId,
        character.pathId,
        grantedPathOptionIds(character),
      ),
    [character],
  );
  const reached = talentLevels.filter((entry) => entry.level <= level);
  const picked = character.talentIds;
  const grantChoices = character.grantChoices ?? {};
  const walked = walkCharacter(character);
  const open = reached.find((entry) => entry.level === openLevel);
  const openPick = open && talentPickAt(open, picked);

  if (talentLevels.length === 0) {
    return (
      <Text size="sm" color="muted">
        Brak talentów dla tej klasy w podręczniku.
      </Text>
    );
  }

  return (
    <Stack gap="sm">
      <Text size="sm" color="muted">
        Talenty: 1 wybór na każdy próg 5 poziomów (od poziomu 5 do 25).
      </Text>
      {reached.length === 0 ? (
        <Text size="sm" color="muted">
          Na obecnym poziomie brak dostępnych talentów.
        </Text>
      ) : (
        <SimpleGrid minColWidth={360} spacing="md">
          {reached.map((entry) => {
            const chosen = talentPickAt(entry, picked);
            return (
              <PathLevelCard
                key={entry.level}
                title={`Talent · poziom ${entry.level}`}
                subtitle={
                  entry.tierIds.length > 1
                    ? "Drzewko klasy lub ścieżki"
                    : undefined
                }
                entryIds={chosen ? [chosen] : []}
                talentLevel
                picks={grantChoices}
                hasChoice
                pending={
                  !chosen ||
                  pickSlotsOf(
                    walked,
                    chosen,
                    chosen.startsWith("pathOption:"),
                  ).some(({ pick }) => pick === undefined)
                }
                onPick={() => setOpenLevel(entry.level)}
                onClear={() => setTalentPick(entry.level, null)}
              />
            );
          })}
        </SimpleGrid>
      )}
      {open ? (
        <PathDecisionModal
          title={`Talent · poziom ${open.level}`}
          optionIds={open.talentIds}
          choose={1}
          talentLevel
          initialSelected={openPick ? [openPick] : []}
          initialPicks={grantChoices}
          draftCharacter={([talentId], picks) =>
            draftTalentPick(character, open.level, talentId ?? null, picks)
          }
          onClose={() => setOpenLevel(null)}
          onSubmit={([talentId], picks) => {
            setTalentPick(open.level, talentId ?? null, picks);
            setOpenLevel(null);
          }}
        />
      ) : null}
    </Stack>
  );
});
