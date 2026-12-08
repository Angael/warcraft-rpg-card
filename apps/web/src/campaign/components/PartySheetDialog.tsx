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
import { WeaponRack } from "@/components/weapons/WeaponsTile";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { Character } from "@/types/character";
import { Segmented, Stack, Text, Title } from "@/ui";
import type { ResourceValues } from "@wrpg/campaign";
import { type ReactNode, useMemo, useState } from "react";
import {
  combatResources,
  destinyResource,
  resourceEdit,
} from "../characterResources";
import s from "./PartySheetDialog.module.css";
import { ResourceValue } from "./ResourceValue";

const TABS = [
  { value: "stats", label: "Statystyki" },
  { value: "skills", label: "Umiejętności" },
  { value: "abilities", label: "Zdolności" },
] as const;
type Tab = (typeof TABS)[number]["value"];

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

type OnEdit = (values: ResourceValues) => void;

function StatsView({
  character,
  onEdit,
}: { character: Character; onEdit?: OnEdit }) {
  return (
    <Stack gap="lg">
      <div className={s.resources}>
        {[...combatResources(character), destinyResource(character)].map(
          (resource) => (
            <ResourceValue
              {...resource}
              key={resource.key}
              resource={resource.key}
              owner={character.name}
              named
              onEdit={
                onEdit &&
                ((next) => onEdit(resourceEdit(character, resource, next)))
              }
            />
          ),
        )}
        <ResourceValue
          resource="preparationPoints"
          label="Przygotowanie"
          tone="success"
          current={character.resources.preparationPoints}
          max={character.resources.maxPreparationPoints}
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
      {character.weapons.length ? (
        <Section title="Uzbrojenie">
          <WeaponRack
            weapons={character.weapons}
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
  onEdit,
  onClose,
}: {
  character: Character;
  /** GM only. */
  onEdit?: OnEdit;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>("stats");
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
          style={{ alignSelf: "flex-start" }}
          value={tab}
          options={TABS}
          onChange={setTab}
        />
        {tab === "stats" ? (
          <StatsView character={character} onEdit={onEdit} />
        ) : null}
        {tab === "skills" ? <SkillsView character={character} /> : null}
        {tab === "abilities" ? <AbilitiesView character={character} /> : null}
      </Stack>
    </ResponsiveDialog>
  );
}
