/**
 * Why: the empty creature that always waits at the end of the GM's list, instead of a form. It has its final
 * id from the start, so when the GM fills in its name, health or initiative the same row becomes a real
 * creature, and the next empty one appears under it. Changing only its kind does not add it.
 * Use in: CampaignPage and the GmBoard stories, with GmBoard's `template`.
 */
import {
  type CampaignAction,
  type CampaignState,
  MAX_NPCS,
  type Participant,
  countNpcs,
  newNpcId,
} from "@wrpg/campaign";
import { useState } from "react";

type CreatureKind = Exclude<Participant["kind"], "character">;

const DEFAULT_NAMES: Record<CreatureKind, string> = {
  enemy: "Wróg",
  npc: "NPC",
};

export const emptyCreature = (
  id: string,
  kind: CreatureKind,
): Participant & { kind: CreatureKind } => ({
  id,
  kind,
  initiative: null,
  inCombat: true,
  statuses: [],
  ended: [],
});

export const useCreatureTemplate = (
  state: CampaignState,
  send: (action: CampaignAction) => void,
) => {
  const [{ id, kind }, setNext] = useState<{ id: string; kind: CreatureKind }>(
    () => ({ id: newNpcId(), kind: "enemy" }),
  );

  /** Takes the actions of the template's row, as if it were already on the list. */
  const fill = (action: CampaignAction) => {
    const add = (
      values: Partial<
        Pick<
          Extract<CampaignAction, { type: "addNpc" }>,
          "name" | "initiative" | "health"
        >
      >,
    ) => {
      send({
        type: "addNpc",
        id,
        kind,
        name: DEFAULT_NAMES[kind],
        initiative: null,
        health: null,
        ...values,
      });
      setNext({ id: newNpcId(), kind });
    };
    if (action.type === "setInitiative") add({ initiative: action.initiative });
    if (action.type !== "updateNpc") return;
    if (action.kind) setNext({ id, kind: action.kind });
    if (action.name) add({ name: action.name });
    if (action.health) add({ health: action.health });
  };

  return {
    template: countNpcs(state) < MAX_NPCS ? emptyCreature(id, kind) : null,
    fill,
  };
};
