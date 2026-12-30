/**
 * Why: another player's character to read: characteristics, defence, skills, weapons and abilities, with
 * the numbers computed by the same engine as the owner's sheet.
 * Use in: CampaignPage (any member opens any character).
 * The GM changes resources here too, destiny points among them, which the row has no room for (`onEdit`).
 * Keep out: editing anything else. The owner changes it on their own sheet.
 */
import { AbilityList } from "@/components/abilities/AbilityList";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { CharacteristicPlates } from "@/components/stats/CharacteristicsTile";
import { DerivedStats } from "@/components/stats/DerivedStatsTile";
import { SkillRows } from "@/components/stats/SkillList";
import { WeaponRack, battleGear } from "@/components/weapons/WeaponsTile";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import {
  deriveCharacter,
  deriveLasting,
} from "@/domain/engine/characterDerived";
import type { Character } from "@/types/character";
import { Segmented, Stack, Text, Title } from "@/ui";
import type { ResourceValues } from "@wrpg/campaign";
import { type ReactNode, useMemo, useState } from "react";
import {
  combatResources,
  destinyResource,
  preparationResource,
} from "../characterResources";
import { companionsAlong } from "./CompanionRows";
import { PartyCompanions } from "./PartyCompanions";
import s from "./PartySheetDialog.module.css";
import { ResourceValue } from "./ResourceValue";

const TABS = [
  { value: "stats", label: "Statystyki" },
  { value: "skills", label: "Umiejętności" },
  { value: "abilities", label: "Zdolności" },
  { value: "companions", label: "Towarzysze" },
] as const;
export type PartySheetTab = (typeof TABS)[number]["value"];

const SKILL_GROUPS = [
  { category: "battle", label: "Bitewne" },
  { category: "basic", label: "Podstawowe" },
  { category: "advanced", label: "Zaawansowane" },
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Stack gap="xs">
      <Title order={4}>{title}</Title>
      {children}
    </Stack>
  );
}

type Tab = PartySheetTab;
type OnEdit = (values: ResourceValues) => void;

function StatsView({
  character,
  onEdit,
}: { character: Character; onEdit?: OnEdit }) {
  const gear = battleGear(character.gear);
  return (
    <Stack gap="lg">
      <div className={s.resources}>
        {[...combatResources(character), destinyResource(character)].map(
          (resource) => (
            <ResourceValue
              key={resource.key}
              face={resource}
              numbers={resource}
              owner={character.name}
              named
              onEdit={
                onEdit &&
                ((next) => next && onEdit({ [resource.key]: next.current }))
              }
            />
          ),
        )}
        <ResourceValue
          face={preparationResource(character)}
          numbers={preparationResource(character)}
          owner={character.name}
          named
        />
      </div>
      <Section title="Cechy">
        <CharacteristicPlates character={character} />
      </Section>
      <Section title="Obrona i ruch">
        <DerivedStats character={character} />
      </Section>
      {gear.length ? (
        <Section title="Uzbrojenie">
          <WeaponRack
            character={character}
            gear={gear}
            values={formulaValuesOf(character)}
          />
        </Section>
      ) : null}
    </Stack>
  );
}

function SkillsView({ character }: { character: Character }) {
  return (
    <Stack gap="lg">
      {SKILL_GROUPS.map(({ category, label }) => (
        <Section key={category} title={label}>
          <SkillRows category={category} character={character} />
        </Section>
      ))}
    </Stack>
  );
}

function AbilitiesView({ character }: { character: Character }) {
  const groups = useMemo(() => {
    const items = buildAbilityItems(
      character.abilities.abilities,
      deriveCharacter(character),
      deriveLasting(character),
    );
    return [
      {
        key: "active",
        label: "Aktywne",
        items: items.filter(({ ability }) => !ability.isPassive),
      },
      {
        key: "passive",
        label: "Pasywne",
        items: items.filter(({ ability }) => ability.isPassive),
      },
    ];
  }, [character]);
  const values = useMemo(() => formulaValuesOf(character), [character]);
  return (
    <AbilityList
      groups={groups}
      mode="battle"
      values={values}
      notesEditable={false}
    />
  );
}

export function PartySheetDialog({
  character,
  initialTab = "stats",
  onEdit,
  onClose,
}: {
  character: Character;
  initialTab?: PartySheetTab;
  /** GM only. */
  onEdit?: OnEdit;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="lg"
      title={character.name || "Postać"}
    >
      <Stack gap="md">
        <Text size="sm" color="muted">
          {characterSubtitle(character.raceId, character.classId)} · poziom{" "}
          {character.experience.level}
        </Text>
        <Segmented
          aria-label="Część karty"
          className={s.tabs}
          value={tab}
          options={
            companionsAlong(character).length
              ? TABS
              : TABS.filter(({ value }) => value !== "companions")
          }
          onChange={setTab}
        />
        {tab === "stats" ? (
          <StatsView character={character} onEdit={onEdit} />
        ) : null}
        {tab === "skills" ? <SkillsView character={character} /> : null}
        {tab === "abilities" ? <AbilitiesView character={character} /> : null}
        {tab === "companions" ? (
          <PartyCompanions character={character} onEdit={onEdit} />
        ) : null}
      </Stack>
    </ResponsiveDialog>
  );
}
