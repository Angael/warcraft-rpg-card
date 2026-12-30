/**
 * The "use" button on the real rules and the real store: Walka and Zdolności side by side on one state, and a turn
 * counter without a campaign. Click through a whole fight: use, undo, "Następna tura".
 */
import { useOwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import { AbilityList } from "@/components/abilities/AbilityList";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { SummoningRitual } from "@/components/companions/summoning/SummoningRitual";
import { ResourceStrip } from "@/components/shell/ResourceStrip";
import type { UseRecord } from "@/domain/abilities/use/useStatus";
import { usesOf } from "@/domain/abilities/use/uses";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { withCharacter } from "@/storybook/CharacterFixture";
import { loadDalinar } from "@/storybook/CharacterFixture";
import type { Character } from "@/types/character";
import { Button, Group, SimpleGrid, Stack, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { UseButton } from "./UseButton";
import type { UseTable } from "./useTable";

const ABILITIES = [
  "ability:orez:heroiczny_cios",
  "ability:orez:stan_bitewny",
  "ability:ksiega_dominacji:psychiczny_atak",
  "ability:powietrze:burza_z_piorunami",
  "ability:powietrze:lancuch_blyskawic",
  "ability:orez:wir_ostrzy",
  "ability:rozbiorka:energia_naboju",
  "ability:odnowienie:orzezwienie",
  "ability:furia:wielocios",
  "ability:demonologia:przywolanie_impow",
  "ability:odnowienie:sadzonki",
  "ability:demonologia:przywolanie_pomniejszego_demona",
  "ability:demonologia:przywolanie_wiekszego_demona",
  "ability:zabojstwo:trucizny_na_bronie",
  "ability:wysokie_elfy_krwawe_elfy_pakt_upadku:pakt_upadku",
  "ability:ksiega_mocy_tajemnych:portal",
  "ability:zakazana_ksiega_nekromancji:ozywienie_zwlok",
  "ability:zakazana_ksiega_nekromancji:armia_szkieletow",
];

/** One who has every pool and an ability of each kind: no single class has them all. */
const loadEverybody = async () => {
  const { character } = await loadDalinar();
  const everybody: Character = {
    ...character,
    resources: {
      ...character.resources,
      energy: { current: 14, max: 20 },
      rage: { current: 11, max: 20 },
    },
    abilities: {
      ...character.abilities,
      abilities: ABILITIES.map((abilityId) => ({
        ...(character.abilities.abilities[0] as object),
        abilityId,
        bought: true,
        helperNote: "",
      })) as Character["abilities"]["abilities"],
    },
  };
  return { character: everybody };
};

function Fight() {
  const { state, participant, onSend } = useOwnRenewal();
  return (
    <Group gap="sm">
      <Text weight="bold">
        {state?.combat ? `Tura ${state.combat.round}` : "Poza walką"}
      </Text>
      <Button
        size="sm"
        onClick={() =>
          void onSend(
            state?.combat
              ? { type: "endTurn", ...state.combat }
              : { type: "startCombat" },
          )
        }
      >
        {state?.combat ? "Następna tura" : "Zacznij walkę"}
      </Button>
      {participant && state?.combat ? (
        <Button
          size="sm"
          variant="light"
          onClick={() => void onSend({ type: "endCombat" })}
        >
          Koniec walki
        </Button>
      ) : null}
    </Group>
  );
}

function Page() {
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );
  const derived = useDerivedCharacter();
  const items = buildAbilityItems(abilities, derived).filter(({ ability }) =>
    ABILITIES.includes(ability.abilityId ?? ""),
  );
  return (
    <Stack gap="md">
      <Fight />
      <ResourceStrip />
      <SimpleGrid minColWidth={340} spacing="lg">
        <AbilityList groups={[{ key: "all", items }]} mode="battle" />
        <AbilityList groups={[{ key: "all", items }]} packed />
      </SimpleGrid>
      <SummoningRitual />
    </Stack>
  );
}

const meta = {
  title: "Sheet/Abilities/Use",
  parameters: { layout: "padded" },
  loaders: [loadEverybody],
  decorators: [withCharacter],
} satisfies Meta;
export default meta;

export const Uzywanie: StoryObj = {
  name: "Używanie",
  render: () => <Page />,
};

const NOW = { fight: 1, turn: 5, clock: 0, day: 0 };
const at = (turn: number) => ({ ...NOW, turn });
const HIT = "ability:orez:heroiczny_cios";
const STORM = "ability:powietrze:burza_z_piorunami";
const DRINK = "ability:odnowienie:orzezwienie";
const STANCE = "ability:orez:stan_bitewny";
const PACT = "ability:wysokie_elfy_krwawe_elfy_pakt_upadku:pakt_upadku";
const FACES: [string, string, UseRecord?, boolean?][] = [
  ["Gotowa", HIT],
  ["Właśnie użyta", HIT, undefined, true],
  ["Stan gotowy", STANCE],
  ["Do podtrzymania", STORM, { on: { at: at(4), paid: at(4) } }],
  ["Podtrzymana", STORM, { on: { at: at(4), paid: at(5) } }, true],
  ["Trwa 3 tury", STORM, { on: { at: at(4), paid: at(5), turns: 4 } }],
  ["Odnawia się", DRINK, { log: [at(4)] }],
  ["Odnawia się, można cofnąć", DRINK, { log: [at(5)] }, true],
  ["Odnawia się poza turami", PACT, { log: [NOW] }],
  ["…i można cofnąć", PACT, { log: [NOW] }, true],
];

/** Every state of the one button, in its one size. */
export const Stany: StoryObj = {
  name: "Stany guzika",
  render: function Render() {
    const character = useCharacterStore((state) => state.character);
    return (
      <SimpleGrid minColWidth={200} spacing="lg">
        {FACES.map(([label, id, record, isLast]) => {
          const [use] = usesOf(character, id);
          if (!use) return null;
          const table: UseTable = {
            character: {
              ...character,
              uses: record ? { [use.key]: record } : undefined,
            },
            now: NOW,
            last: isLast
              ? { undo: { key: use.key, paid: [] }, at: NOW, companionIds: [] }
              : null,
            press: () => undefined,
            takeBack: () => undefined,
            wear: () => undefined,
          };
          return (
            <Stack key={label} gap="xs">
              <Text size="sm">{label}</Text>
              <UseButton use={use} table={table} />
            </Stack>
          );
        })}
      </SimpleGrid>
    );
  },
};
