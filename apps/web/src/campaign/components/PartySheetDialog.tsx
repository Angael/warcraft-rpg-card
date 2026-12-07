/**
 * Why: another player's character to read: characteristics, defence, skills, weapons and abilities, with
 * the numbers computed by the same engine as the owner's sheet.
 * Use in: CampaignPage (any member opens any character).
 * Keep out: editing. The owner changes it on their own sheet.
 */
import { AbilityList } from "@/components/abilities/AbilityList";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  characterArmor,
  characterSpeed,
} from "@/domain/character/combatSummary";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { calculateCourage } from "@/lib/calculations";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import { Chip, ChipGroup, SimpleGrid, Stack, Stat, Text, Title } from "@/ui";
import { type ReactNode, useMemo, useState } from "react";

const TABS = [
  { key: "stats", label: "Statystyki" },
  { key: "skills", label: "Umiejętności" },
  { key: "abilities", label: "Zdolności" },
] as const;
type Tab = (typeof TABS)[number]["key"];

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

function StatsView({ character }: { character: Character }) {
  const { characteristics, movement, resources } = deriveCharacter(character);
  const own = character.resources;
  const facts: [string, ReactNode][] = [
    ["Zdrowie", `${own.health.current}/${resources.health.max}`],
    [
      own.energyName.trim() || "Energia",
      `${own.energy.current}/${resources.energy.max}`,
    ],
    ["Kondycja", `${own.stamina.current}/${resources.stamina.max}`],
    ["Przeznaczenie", `${own.destinyPoints}/${resources.destinyPoints.max}`],
    [
      "Przygotowanie",
      `${own.preparationPoints}/${resources.preparationPoints.max}`,
    ],
    ["Pancerz", characterArmor(character)],
    ["Szybkość", characterSpeed(character)],
    [
      "Odwaga",
      calculateCourage(character.experience.level, characteristics.SPT.total),
    ],
    ["Ruch", movement.movement],
    ["Szarża", movement.charge],
    ["Bieg", movement.run],
  ];
  return (
    <Stack gap="lg">
      <Section title="Cechy">
        <SimpleGrid minColWidth={74} spacing="xs">
          {CHARACTERISTICS.map((key) => (
            <Stat
              key={key}
              layout="center"
              label={key}
              value={Math.round(characteristics[key].total)}
            />
          ))}
        </SimpleGrid>
      </Section>
      <Section title="Walka">
        <SimpleGrid minColWidth={185} spacing="xs">
          {facts.map(([label, value]) => (
            <Stat key={label} layout="split" label={label} value={value} />
          ))}
        </SimpleGrid>
      </Section>
      {character.weapons.length ? (
        <Section title="Uzbrojenie">
          <ChipGroup>
            {character.weapons.map((weapon, index) => (
              <Chip key={`${weapon.name}-${index}`} label={weapon.name}>
                {weapon.damage}
              </Chip>
            ))}
          </ChipGroup>
        </Section>
      ) : null}
    </Stack>
  );
}

function SkillsView({ character }: { character: Character }) {
  const { skills } = deriveCharacter(character);
  return (
    <Stack gap="lg">
      {SKILL_GROUPS.map(({ category, label }) => (
        <Section key={category} title={label}>
          <SimpleGrid minColWidth={220} spacing="xs">
            {SKILL_REFERENCES.filter((ref) => ref.category === category).map(
              (ref) => {
                const skill = skills[ref.id];
                if (!skill) return null;
                return (
                  <Stat
                    key={ref.id}
                    layout="split"
                    size="sm"
                    label={ref.name}
                    value={
                      category === "advanced"
                        ? `+${skill.bonus}`
                        : `${skill.chances.join(" / ")}%`
                    }
                  />
                );
              },
            )}
          </SimpleGrid>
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
  onClose,
}: {
  character: Character;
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
        <ChipGroup>
          {TABS.map(({ key, label }) => (
            <Chip
              key={key}
              size="lg"
              active={tab === key}
              onClick={() => setTab(key)}
            >
              {label}
            </Chip>
          ))}
        </ChipGroup>
        {tab === "stats" ? <StatsView character={character} /> : null}
        {tab === "skills" ? <SkillsView character={character} /> : null}
        {tab === "abilities" ? <AbilitiesView character={character} /> : null}
      </Stack>
    </ResponsiveDialog>
  );
}
