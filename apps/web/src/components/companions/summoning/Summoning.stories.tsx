import { AbilityProse } from "@/components/abilities/AbilityProse";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SummoningRitual } from "./SummoningRitual";

/** The underlined words of an ability; „Przywołaj” in their popover plays the ritual (the tab itself is not here). */
function Summoning({
  abilityId,
  canSummon,
}: { abilityId: string; canSummon: boolean }) {
  const ability = handbookAbility(abilityId);
  return (
    <div style={{ maxWidth: 480, paddingTop: 420 }}>
      <AbilityProse
        text={ability?.description ?? ""}
        summons={ability?.summons}
        canSummon={canSummon}
        values={null}
      />
      <SummoningRitual />
    </div>
  );
}

const meta = {
  title: "Sheet/Companions/Summoning",
  component: Summoning,
  args: { abilityId: "ability:odnowienie:sadzonki", canSummon: true },
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof Summoning>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Saplings: Story = {};
/** Somebody else's sheet: the creature can only be read about. */
export const ReadOnly: Story = { args: { canSummon: false } };
