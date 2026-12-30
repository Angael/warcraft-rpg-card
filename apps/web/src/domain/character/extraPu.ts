/**
 * Why: PU from play, on top of those from the level and the handbook's grants: the once-in-a-life potion, what the
 * GM gave, and entries the player wrote. All are one saved list; an entry with a fixed id can be there only once.
 * Use in: the PU pools (lib/puSpending), the "Rozliczenie PU" dialog and the character store.
 * Keep out: the GM's edit (packages/campaign › resources.ts, campaign/resourceValues).
 */
import type { Character } from "@/types/character";
import { type ExtraPu, GM_PU_ID } from "@wrpg/campaign";
import { produce } from "immer";

/** Mikstura Prawdziwego Spokoju, brewed from Czarny Lotos: 1 PU, once in a life. */
export const PU_POTION: Readonly<ExtraPu> = {
  id: "recipe:mikstura_prawdziwego_spokoju",
  pu: 1,
  reason: "",
};

/** The name of an entry the app knows; the player's own ones have none. */
export const extraPuName = (id: string): string | undefined =>
  id === GM_PU_ID
    ? "Nagroda od MG"
    : id === PU_POTION.id
      ? "Mikstura Prawdziwego Spokoju"
      : undefined;

export const extraPuTotal = ({ extraPu }: Character): number =>
  extraPu.reduce((total, { pu }) => total + pu, 0);

/** Does nothing when an entry with this id is already there. */
export const addExtraPu = (character: Character, entry: ExtraPu): Character =>
  produce(character, (draft) => {
    if (!draft.extraPu.some(({ id }) => id === entry.id))
      draft.extraPu.push({ ...entry });
  });

export const updateExtraPu = (
  character: Character,
  id: string,
  change: Partial<Omit<ExtraPu, "id">>,
): Character =>
  produce(character, (draft) => {
    const entry = draft.extraPu.find((entry) => entry.id === id);
    if (entry) Object.assign(entry, change);
  });

export const removeExtraPu = (character: Character, id: string): Character =>
  produce(character, (draft) => {
    draft.extraPu = draft.extraPu.filter((entry) => entry.id !== id);
  });
