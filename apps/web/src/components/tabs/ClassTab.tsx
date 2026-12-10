/**
 * Why: the class tab: the class hero with the starting bonuses (race, origin, class cards with their
 * art) in a drawer under it, since they rarely matter after creation, then path decisions and talents
 * as level roads side by side.
 */
import { TalentsTable } from "@/components/TalentsTable";
import { ZandalariLoaTile } from "@/components/shared/ZandalariLoaPicker/ZandalariLoaTile";
import { classEmblem, identityArt } from "@/components/shared/handbookArt";
import { PathDecisionModal } from "@/components/tabs/classTab/PathDecisionModal";
import { StartingBonusCard } from "@/components/tabs/classTab/StartingBonusCard";
import { StartingChoices } from "@/components/tabs/classTab/StartingChoices";
import { pathLevelStep } from "@/components/tabs/classTab/pathLevelStep";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import {
  identityName,
  originOptionsOf,
} from "@/domain/character/creationOptions";
import {
  setPathLevelPicks as draftPathLevelPicks,
  editableStartingChoices,
  openDecisions,
  walkCharacter,
} from "@/domain/character/grantPicks";
import { ZANDALARI_LOA_CHOICE_KEY } from "@/domain/character/zandalariLoaIds";
import {
  type GrantContext,
  grantApplies,
  handbookGrantsFor,
} from "@/domain/engine/handbookGrants";
import {
  classPathName,
  pathLevelsOf,
  progressionOf,
} from "@/domain/engine/progression";
import { useCharacterStore } from "@/store/characterStore";
import { isClassId } from "@/types/enums";
import {
  FactStrip,
  IconMark,
  PlainButton,
  Readout,
  Stack,
  Stepper,
  Text,
  UiTile,
} from "@/ui";
import { type Grant, choiceKey } from "@wrpg/handbook";
import { ChevronDown, GitBranchPlus, Sparkles, Sword } from "lucide-react";
import { useId, useMemo, useState } from "react";
import classes from "./ClassTab.module.css";
import { pickSlotsOf } from "./classTab/grantSummary";

const startingBonuses = (entryId: string, context: GrantContext) => {
  const { picks } = context;
  const applies = (grant: Grant) => grantApplies(grant.when, context);
  const base = handbookGrantsFor(entryId).filter(applies);
  // List fixed bonuses first, followed by the chosen extras, in each section.
  const selected = base.flatMap((grant) =>
    grant.kind === "choice"
      ? (grant.options.find(
          (option) => option.id === picks[choiceKey(entryId, grant.id)],
        )?.grants ?? [])
      : [],
  );
  const stats: Partial<Record<string, number>> = {};
  const skills: { skillKey: string; rank: number }[] = [];
  const abilities: { id: string; name: string }[] = [];
  for (const grant of [...base, ...selected.filter(applies)]) {
    if (grant.kind === "characteristic") {
      stats[grant.stat] = (stats[grant.stat] ?? 0) + grant.amount;
    } else if (grant.kind === "characteristicChoice") {
      const stat = picks[choiceKey(entryId, grant.id)];
      if (stat) stats[stat] = (stats[stat] ?? 0) + grant.amount;
    } else if (grant.kind === "skillRank") {
      skills.push({ skillKey: grant.skillId, rank: grant.rank });
    } else if (grant.kind === "ability") {
      const ability = handbookAbility(grant.abilityId);
      if (ability) abilities.push({ id: ability.id, name: ability.name });
    }
  }
  return { stats, skills, abilities };
};

export function ClassTab() {
  const character = useCharacterStore((state) => state.character);
  const setPathLevelPicks = useCharacterStore(
    (state) => state.setPathLevelPicks,
  );
  const setStartingChoice = useCharacterStore(
    (state) => state.setStartingChoice,
  );
  const classChoices = character.classCreationChoices;
  const characterClass = identityName(character.classId);
  const characterPath = classPathName(character.pathId) ?? "";
  const characterRace = identityName(character.raceId);
  const characterOrigin =
    originOptionsOf(character.raceId).find(
      (origin) => origin.id === character.originId,
    )?.name ?? "";

  // Handbook path levels reached so far (#35 PR B: from the ability-text index).
  const allLevels = useMemo(
    () => pathLevelsOf(character.pathId),
    [character.pathId],
  );
  const reachedLevels = allLevels.filter(
    (level) => level.level <= character.experience.level,
  );
  const progression = progressionOf(character);
  const walked = walkCharacter(character);
  const openDecisionCount = openDecisions(character);
  const pendingLevelIds = new Set(progression.pendingPathLevelIds);
  const pickedOptionIds = new Set(character.pathOptionIds ?? []);
  const grantChoices = character.grantChoices ?? {};
  const automaticWithChoices = new Set<string>();
  for (const level of reachedLevels) {
    const slots = level.options.flatMap((id) => pickSlotsOf(walked, id));
    if (level.choose === undefined && slots.length > 0)
      automaticWithChoices.add(level.id);
    if (slots.some(({ pick }) => pick === undefined))
      pendingLevelIds.add(level.id);
  }
  const startingChoices = editableStartingChoices(character, walked).filter(
    ({ key }) => key !== ZANDALARI_LOA_CHOICE_KEY, // has its own tile
  );
  const [openLevelId, setOpenLevelId] = useState<string | null>(null);
  const drawerId = useId();
  const openLevel = reachedLevels.find((level) => level.id === openLevelId);

  const art = identityArt(
    character.raceId,
    character.originId || undefined,
    character.classId,
  );
  const startingBonusSections = [
    {
      key: "race",
      kicker: "Rasa",
      id: character.raceId,
      name: characterRace,
      art: art.race,
    },
    {
      key: "origin",
      kicker: "Pochodzenie",
      id: character.originId,
      name: characterOrigin,
      art: art.origin,
    },
    {
      key: "class",
      kicker: "Klasa",
      id: character.classId,
      name: characterClass,
      art: art.class,
    },
  ].filter((section) => section.name);
  // Choices of abilities owned outside the race, origin and class (bought, kept from old saves).
  const otherChoices = startingChoices.filter(
    ({ root }) => !startingBonusSections.some(({ id }) => id === root.entryId),
  );
  const startingOpen = openDecisionCount.starting;
  const [bonusesOpen, setBonusesOpen] = useState(startingOpen > 0);

  return (
    <Stack gap="lg">
      <section
        className={classes.identity}
        data-open={bonusesOpen || undefined}
      >
        <header className={classes.hero}>
          <div className={classes.heroMain}>
            {isClassId(character.classId) ? (
              <img
                src={classEmblem(character.classId)}
                alt=""
                className={classes.heroEmblem}
              />
            ) : (
              <IconMark tone="accent" variant="filled" size="xl">
                <Sword size={24} />
              </IconMark>
            )}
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
          <FactStrip className={classes.heroFacts}>
            {characterRace ? (
              <Readout label="Rasa" value={characterRace} size="sm" />
            ) : null}
            {characterOrigin ? (
              <Readout label="Pochodzenie" value={characterOrigin} size="sm" />
            ) : null}
            <Readout
              label="Poziom"
              value={character.experience.level}
              size="sm"
            />
          </FactStrip>
        </header>
        <PlainButton
          className={classes.drawerToggle}
          aria-expanded={bonusesOpen}
          aria-controls={drawerId}
          onClick={() => setBonusesOpen((open) => !open)}
        >
          <span className={classes.drawerArt} aria-hidden>
            {startingBonusSections.map((section) =>
              section.art ? (
                <img key={section.key} src={section.art} alt="" />
              ) : null,
            )}
          </span>
          <span className={classes.drawerText}>
            <span className={classes.drawerLabel}>Bonusy startowe</span>
            <span className={classes.drawerSummary}>
              {startingOpen > 0 ? (
                <span className={classes.drawerPending}>
                  {startingOpen === 1
                    ? "1 wybór czeka"
                    : startingOpen < 5
                      ? `${startingOpen} wybory czekają`
                      : `${startingOpen} wyborów czeka`}
                </span>
              ) : (
                startingBonusSections.map(({ name }) => name).join(" · ")
              )}
            </span>
          </span>
          <span className={classes.drawerAction}>
            {bonusesOpen ? "Zwiń" : "Pokaż"}
            <ChevronDown size={16} className={classes.drawerChevron} />
          </span>
        </PlainButton>
        <div id={drawerId} className={classes.drawer} inert={!bonusesOpen}>
          <div className={classes.drawerInner}>
            <div className={classes.drawerPad}>
              <div className={classes.bonusGrid}>
                {startingBonusSections.map((section) => (
                  <StartingBonusCard
                    key={section.key}
                    kicker={section.kicker}
                    name={section.name}
                    art={section.art}
                    {...startingBonuses(section.id, walked.context)}
                  >
                    {section.key === "class" && classChoices.freePUBasic > 0 ? (
                      <Readout
                        label="Darmowe PU"
                        value={classChoices.freePUBasic}
                        size="sm"
                        tone="accent"
                        hint="Dodatkowe Punkty Umiejętności (PU) od klasy, które można wydać wyłącznie na umiejętności podstawowe. Rozdysponujesz je w zakładce Umiejętności."
                      />
                    ) : null}
                    <StartingChoices
                      title="Wybory"
                      choices={startingChoices.filter(
                        ({ root }) => root.entryId === section.id,
                      )}
                      onSave={setStartingChoice}
                    />
                  </StartingBonusCard>
                ))}
              </div>
              <StartingChoices
                title="Wybory: zdolności"
                choices={otherChoices}
                onSave={setStartingChoice}
              />
            </div>
          </div>
        </div>
      </section>

      <ZandalariLoaTile />

      <div className={classes.roads}>
        <UiTile
          title="Decyzje ścieżki"
          titleIcon={<GitBranchPlus size={18} />}
          collapsible={false}
        >
          {allLevels.length === 0 ? (
            <Text size="sm" color="muted">
              Postać nie ma wybranej ścieżki.
            </Text>
          ) : (
            <Stepper
              aria-label="Decyzje ścieżki"
              unit="lvl"
              current={character.experience.level}
              progressKey={`${character.name}|${character.pathId}:path`}
              steps={allLevels.map((level) => {
                const hasChoice = level.choose !== undefined;
                return pathLevelStep({
                  key: level.id,
                  level: level.level,
                  entryIds: hasChoice
                    ? level.options.filter((id) => pickedOptionIds.has(id))
                    : level.options,
                  optionIds: level.options,
                  reached: level.level <= character.experience.level,
                  picks: grantChoices,
                  hasChoice: hasChoice || automaticWithChoices.has(level.id),
                  pending: pendingLevelIds.has(level.id),
                  testId: "path-level-card",
                  onPick: () => setOpenLevelId(level.id),
                });
              })}
            />
          )}
        </UiTile>

        <UiTile
          title="Talenty"
          titleIcon={<Sparkles size={18} />}
          collapsible={false}
        >
          <TalentsTable />
        </UiTile>
      </div>

      {openLevel ? (
        <PathDecisionModal
          title={`${characterPath} · poziom ${openLevel.level}`}
          optionIds={openLevel.options}
          choose={openLevel.choose ?? openLevel.options.length}
          fixedOptions={openLevel.choose === undefined}
          initialSelected={openLevel.options.filter(
            (id) => openLevel.choose === undefined || pickedOptionIds.has(id),
          )}
          initialPicks={grantChoices}
          draftCharacter={(selected, picks) =>
            draftPathLevelPicks(character, openLevel.id, selected, picks)
          }
          onClose={() => setOpenLevelId(null)}
          onClear={
            openLevel.choose !== undefined &&
            openLevel.options.some((id) => pickedOptionIds.has(id))
              ? () => {
                  setPathLevelPicks(openLevel.id, []);
                  setOpenLevelId(null);
                }
              : undefined
          }
          onSubmit={(selected, picks) => {
            setPathLevelPicks(openLevel.id, selected, picks);
            setOpenLevelId(null);
          }}
        />
      ) : null}
    </Stack>
  );
}
