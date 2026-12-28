import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { createDefaultCharacter } from "@/types/character";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AbilityCard } from "./AbilityCard";
import { derivedAbilityView } from "./derivedAbilityView";
const abilityId = "ability:ksiega_paktow:umowa_zmiana_wygladu";
const c = createDefaultCharacter();
c.classId = "class:czarnoksieznik";
c.pathId = "classPath:czarnoksieznik:prawnik_z_piekla_rodem";
c.experience.level = 21;
c.pathOptionIds = [
  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:21:periculum_es_emptoris",
];
c.abilities.abilities = [{ abilityId, bought: true }];
const meta = {
  title: "Sheet/Abilities/PactCost",
  component: AbilityCard,
  args: {
    abilityIndex: 0,
    ability: resolveAbility({ abilityId, bought: true }),
    derived: derivedAbilityView(deriveCharacter(c).abilities[abilityId]!),
    readOnly: true,
    values: null,
  },
} satisfies Meta<typeof AbilityCard>;
export default meta;
export const Discount: StoryObj<typeof meta> = {};
export const Hands: StoryObj<typeof meta> = {
  args: {
    ability: resolveAbility({
      abilityId: "ability:zabojstwo:dobijajacy_strzal",
      bought: true,
    }),
    derived: undefined,
  },
};
