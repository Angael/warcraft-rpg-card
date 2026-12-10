/**
 * Why: the class tab's talent levels (5, 10, 15, 20, 25) from the handbook: per reached level the
 * picked talent (one from the class tree or, for Tarczownik/Grzybomanta, the path's tree) as a
 * stepper (later levels locked), with a dialog to pick or change it. Saved as handbook talent ids (`character.talentIds`); open levels
 * are derived from the level (domain/engine/progression.ts).
 * Use in: components/tabs/ClassTab.tsx.
 * Keep out: talent rules (derive) and the option card (tabs/classTab/PathOptionCard.tsx).
 */
import { PathDecisionModal } from "@/components/tabs/classTab/PathDecisionModal";
import { pickSlotsOf } from "@/components/tabs/classTab/grantSummary";
import { pathLevelStep } from "@/components/tabs/classTab/pathLevelStep";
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
import { Stack, Stepper, Text } from "@/ui";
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
  const picked = character.talentIds;
  const grantChoices = character.grantChoices ?? {};
  const walked = walkCharacter(character);
  const open = talentLevels.find(
    (entry) => entry.level === openLevel && entry.level <= level,
  );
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
      <Stepper
        aria-label="Talenty"
        unit="lvl"
        current={level}
        progressKey={`${character.name}|${character.classId}:talents`}
        steps={talentLevels.map((entry) => {
          const chosen = talentPickAt(entry, picked);
          return pathLevelStep({
            key: String(entry.level),
            level: entry.level,
            subtitle:
              entry.tierIds.length > 1
                ? "Drzewko klasy lub ścieżki"
                : undefined,
            entryIds: chosen ? [chosen] : [],
            optionIds: entry.talentIds,
            reached: entry.level <= level,
            talentLevel: true,
            picks: grantChoices,
            hasChoice: true,
            pending:
              !chosen ||
              pickSlotsOf(
                walked,
                chosen,
                chosen.startsWith("pathOption:"),
              ).some(({ pick }) => pick === undefined),
            testId: "talent-level-step",
            onPick: () => setOpenLevel(entry.level),
          });
        })}
      />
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
          onClear={
            openPick
              ? () => {
                  setTalentPick(open.level, null);
                  setOpenLevel(null);
                }
              : undefined
          }
          onSubmit={([talentId], picks) => {
            setTalentPick(open.level, talentId ?? null, picks);
            setOpenLevel(null);
          }}
        />
      ) : null}
    </Stack>
  );
});
