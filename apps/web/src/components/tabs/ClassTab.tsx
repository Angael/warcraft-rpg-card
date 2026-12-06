/** Shows handbook progression and previews the legacy starting grants for a character. */
import { TalentsTable } from "@/components/TalentsTable";
import { ZandalariLoaTile } from "@/components/shared/ZandalariLoaPicker/ZandalariLoaTile";
import {
  type AbilityPreview,
  BonusSection,
} from "@/components/tabs/classTab/BonusSection";
import { PathDecisionModal } from "@/components/tabs/classTab/PathDecisionModal";
import { PathLevelCard } from "@/components/tabs/classTab/PathLevelCard";
import type { SkillGrant } from "@/data/starting/classStartingData";
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import {
  toV1ClassId,
  toV1OriginId,
  toV1RaceId,
} from "@/domain/character/v1IdBridge";
import {
  classPathName,
  pathLevelsOf,
  progressionOf,
} from "@/domain/engine/progression";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getRaceAbilityBook, getRaceOriginById } from "@/lib/raceAbilityBook";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import {
  getWowClassNameById,
  getWowOriginNameById,
  getWowRaceNameById,
} from "@/lib/wowReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Chip,
  ChipGroup,
  IconMark,
  SimpleGrid,
  Stack,
  Text,
  Tooltip,
  UiTile,
} from "@/ui";
import {
  ArrowBigRightDash,
  CircleHelp,
  GitBranchPlus,
  Sparkles,
  Sword,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import classes from "./ClassTab.module.css";

const buildSkillGroupKey = (skills: SkillGrant[]): string =>
  skills
    .map((entry) => `${getSkillNameByKey(entry.skillKey)} (${entry.rank})`)
    .join(", ");

export function ClassTab() {
  const character = useCharacterStore((state) => state.character);
  const setPathLevelPicks = useCharacterStore(
    (state) => state.setPathLevelPicks,
  );
  const classChoices = character.classCreationChoices;
  const characterClass = getWowClassNameById(character.classId) ?? "";
  const characterPath = classPathName(character.pathId) ?? "";
  const characterRace = getWowRaceNameById(character.raceId) ?? "";
  const characterOrigin = getWowOriginNameById(character.originId) ?? "";

  // Handbook path levels reached so far (#35 PR B: from the ability-text index).
  const reachedLevels = useMemo(
    () =>
      pathLevelsOf(character.pathId).filter(
        (level) => level.level <= character.experience.level,
      ),
    [character.pathId, character.experience.level],
  );
  const progression = progressionOf(character);
  const pendingLevelIds = new Set(progression.pendingPathLevelIds);
  const pickedOptionIds = new Set(character.pathOptionIds ?? []);
  const grantChoices = character.grantChoices ?? {};
  const [openLevelId, setOpenLevelId] = useState<string | null>(null);
  const openLevel = reachedLevels.find((level) => level.id === openLevelId);

  const raceData = useMemo(
    () => getRaceStartingData(toV1RaceId(character.raceId)),
    [character.raceId],
  );
  const originData = useMemo(
    () =>
      character.raceId && character.originId
        ? getOriginStartingData(
            toV1RaceId(character.raceId),
            toV1OriginId(character.originId),
          )
        : null,
    [character.raceId, character.originId],
  );
  const raceAbilityBook = useMemo(
    () => getRaceAbilityBook(toV1RaceId(character.raceId)),
    [character.raceId],
  );
  const originAbilities = useMemo(() => {
    if (!raceAbilityBook || !character.originId) {
      return [] as AbilityPreview[];
    }
    const match = getRaceOriginById(
      toV1RaceId(character.raceId),
      toV1OriginId(character.originId),
    );
    return (match?.abilities ?? []).map((entry) => ({
      id: entry.id,
      name: entry.name,
      isPassive: entry.isPassive,
    }));
  }, [raceAbilityBook, character.raceId, character.originId]);
  const classStartingData = useMemo(
    () => getClassStartingData(toV1ClassId(character.classId)),
    [character.classId],
  );
  const classStarterAbilities = useMemo(
    () => getClassStarterAbilities(toV1ClassId(character.classId)),
    [character.classId],
  );

  const classSummaryStats = useMemo(() => {
    if (!classStartingData) return {} as Partial<Record<string, number>>;
    const stats = { ...classStartingData.stats };
    if (
      classChoices.chosenStat &&
      classStartingData.choiceStats?.options.includes(classChoices.chosenStat)
    ) {
      stats[classChoices.chosenStat] =
        (stats[classChoices.chosenStat] ?? 0) +
        classStartingData.choiceStats.bonus;
    }
    return stats;
  }, [classStartingData, classChoices.chosenStat]);

  const classSummarySkills = useMemo(() => {
    if (!classStartingData) return [] as SkillGrant[];
    const skills = [
      ...classStartingData.basicSkills,
      ...classStartingData.combatSkills,
      ...classStartingData.advancedSkills,
    ];
    if (
      classStartingData.advancedSkillChoice &&
      classChoices.advancedSkillPackage
    ) {
      const selectedGroup = classStartingData.advancedSkillChoice.options.find(
        (group) =>
          buildSkillGroupKey(group) === classChoices.advancedSkillPackage,
      );
      if (selectedGroup) {
        skills.push(...selectedGroup);
      }
    }
    return skills;
  }, [classStartingData, classChoices.advancedSkillPackage]);

  const classSummaryAbilities = useMemo(() => {
    if (!classStarterAbilities) return [] as AbilityPreview[];
    const selectedAbility = classStarterAbilities.choiceGroup.find(
      (ability) => ability.name === classChoices.chosenAbility,
    );
    return [
      ...classStarterAbilities.alwaysGranted.map((ability) => ({
        id: ability.id,
        name: ability.name,
        isPassive: ability.isPassive,
      })),
      ...(selectedAbility
        ? [
            {
              id: selectedAbility.id,
              name: selectedAbility.name,
              isPassive: selectedAbility.isPassive,
            },
          ]
        : []),
    ];
  }, [classStarterAbilities, classChoices.chosenAbility]);

  const startingBonusSections = useMemo(() => {
    const sections: Array<{ key: string; content: ReactNode }> = [];

    if (raceData) {
      sections.push({
        key: "race",
        content: (
          <BonusSection
            label={`Bonusy rasowe (${characterRace})`}
            stats={raceData.base.stats}
            skills={raceData.base.skills}
            abilities={(raceAbilityBook?.baseAbilities ?? []).map((entry) => ({
              id: entry.id,
              name: entry.name,
              isPassive: entry.isPassive,
            }))}
          />
        ),
      });
    }

    if (originData) {
      sections.push({
        key: "origin",
        content: (
          <BonusSection
            label={`Bonusy z pochodzenia (${characterOrigin})`}
            stats={originData.stats}
            skills={originData.skills}
            abilities={originAbilities}
          />
        ),
      });
    }

    if (classStartingData) {
      sections.push({
        key: "class",
        content: (
          <BonusSection
            label={`Bonusy klasowe (${characterClass})`}
            stats={classSummaryStats}
            skills={classSummarySkills}
            abilities={classSummaryAbilities}
          />
        ),
      });
    }

    return sections;
  }, [
    raceData,
    characterRace,
    raceAbilityBook,
    originData,
    characterOrigin,
    originAbilities,
    classStartingData,
    characterClass,
    classSummaryStats,
    classSummarySkills,
    classSummaryAbilities,
  ]);

  return (
    <Stack gap="lg">
      <header className={classes.hero}>
        <div className={classes.heroMain}>
          <IconMark tone="accent" variant="filled" size="xl">
            <Sword size={24} />
          </IconMark>
          <div>
            <Text size="xs" weight="bold" uppercase color="muted">
              Klasa i ścieżka
            </Text>
            <h2 className={classes.heroTitle}>
              {characterClass || "Klasa"}
              {characterPath ? (
                <>
                  {" · "}
                  <span className={classes.heroPath}>{characterPath}</span>
                </>
              ) : null}
            </h2>
          </div>
        </div>
        <ChipGroup>
          {characterRace ? <Chip label="Rasa">{characterRace}</Chip> : null}
          {characterOrigin ? (
            <Chip label="Pochodzenie">{characterOrigin}</Chip>
          ) : null}
          <Chip label="Poziom">{character.experience.level}</Chip>
          <Tooltip
            size="sm"
            label="Dodatkowe Punkty Umiejętności (PU) od klasy, które można wydać wyłącznie na umiejętności podstawowe. Rozdysponujesz je w zakładce Umiejętności."
          >
            <Chip
              label="Darmowe PU"
              tabIndex={0}
              style={{ cursor: "help" }}
              rightSection={<CircleHelp size={12} />}
            >
              {classChoices.freePUBasic}
            </Chip>
          </Tooltip>
        </ChipGroup>
      </header>

      <ZandalariLoaTile />

      <UiTile
        title="Statystyki startowe"
        titleIcon={<ArrowBigRightDash size={18} />}
        collapsible={false}
      >
        <Stack gap="sm">
          <SimpleGrid minColWidth={260} spacing="sm">
            {startingBonusSections.map((section) => (
              <div key={section.key}>{section.content}</div>
            ))}
          </SimpleGrid>
        </Stack>
      </UiTile>

      <UiTile
        title="Decyzje ścieżki"
        titleIcon={<GitBranchPlus size={18} />}
        rightSection={
          pendingLevelIds.size > 0 ? (
            <Badge tone="warning" variant="light">
              Nierozstrzygnięte: {pendingLevelIds.size}
            </Badge>
          ) : (
            <Badge tone="success" variant="light">
              Uzupełnione
            </Badge>
          )
        }
        collapsible={false}
      >
        <Stack gap="sm">
          {reachedLevels.length === 0 ? (
            <Text size="sm" color="muted">
              {characterPath
                ? "Na obecnym poziomie nie ma jeszcze decyzji ścieżki."
                : "Postać nie ma wybranej ścieżki."}
            </Text>
          ) : (
            reachedLevels.map((level) => {
              const hasChoice = level.choose !== undefined;
              return (
                <PathLevelCard
                  key={level.id}
                  title={`Poziom ${level.level}`}
                  subtitle={characterPath}
                  entryIds={
                    hasChoice
                      ? level.options.filter((id) => pickedOptionIds.has(id))
                      : level.options
                  }
                  picks={grantChoices}
                  hasChoice={hasChoice}
                  pending={pendingLevelIds.has(level.id)}
                  onPick={() => setOpenLevelId(level.id)}
                  onClear={() => setPathLevelPicks(level.id, [])}
                />
              );
            })
          )}
        </Stack>
      </UiTile>

      <UiTile
        title="Talenty"
        titleIcon={<Sparkles size={18} />}
        collapsible={false}
      >
        <TalentsTable />
      </UiTile>

      {openLevel ? (
        <PathDecisionModal
          title={`${characterPath} · poziom ${openLevel.level}`}
          optionIds={openLevel.options}
          choose={openLevel.choose ?? openLevel.options.length}
          initialSelected={openLevel.options.filter((id) =>
            pickedOptionIds.has(id),
          )}
          initialPicks={grantChoices}
          onClose={() => setOpenLevelId(null)}
          onSubmit={(selected, picks) => {
            setPathLevelPicks(openLevel.id, selected, picks);
            setOpenLevelId(null);
          }}
        />
      ) : null}
    </Stack>
  );
}
