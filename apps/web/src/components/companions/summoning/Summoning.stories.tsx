import { AbilityProse } from "@/components/abilities/AbilityProse";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { loadDalinar, withCharacter } from "@/storybook/CharacterFixture";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** The underlined words of an ability: they tell who comes. Calling them is the "use" button's (Sheet/Abilities/Use). */
function Summoning({ abilityId }: { abilityId: string }) {
  const ability = handbookAbility(abilityId);
  return (
    <div style={{ maxWidth: 480, paddingTop: 420 }}>
      <AbilityProse
        text={ability?.description ?? ""}
        summons={ability?.summons}
        values={null}
      />
    </div>
  );
}

const meta = {
  title: "Sheet/Companions/Summoning",
  component: Summoning,
  args: { abilityId: "ability:odnowienie:sadzonki" },
  loaders: [loadDalinar],
  decorators: [withCharacter],
} satisfies Meta<typeof Summoning>;
export default meta;

export const Saplings: StoryObj<typeof meta> = {};
