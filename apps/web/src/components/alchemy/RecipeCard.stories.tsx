import { ALCHEMY_RECIPES_BY_CIRCLE } from "@/domain/alchemy/handbookAlchemy";
import { useCharacterStore } from "@/store/characterStore";
import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useLayoutEffect } from "react";
import { RecipeCard } from "./RecipeCard";

const recipe = ALCHEMY_RECIPES_BY_CIRCLE[2][0];

/** A warrior without the alchemy book, knowing the given recipes. */
function Alchemist({
  known,
  children,
}: { known: string[]; children: ReactNode }) {
  useLayoutEffect(() => {
    const previous = useCharacterStore.getState().character;
    const character = createMockCharacter();
    useCharacterStore.setState({
      character: {
        ...character,
        alchemy: { ...character.alchemy, knownRecipeIds: known },
      },
    });
    return () => {
      useCharacterStore.setState({ character: previous });
    };
  }, [known]);
  return <div style={{ maxWidth: 420 }}>{children}</div>;
}

const meta = {
  title: "Sheet/Alchemy/RecipeCard",
  component: RecipeCard,
  args: { recipe, onOpenBrew: () => {} },
  decorators: [
    (Story, { parameters }) => (
      <Alchemist known={parameters.known}>
        <Story />
      </Alchemist>
    ),
  ],
} satisfies Meta<typeof RecipeCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Above the character's circle: it warns, learning stays possible. */
export const CircleUnavailable: Story = { parameters: { known: [] } };
export const Known: Story = { parameters: { known: [recipe.id] } };
