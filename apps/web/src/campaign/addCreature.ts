/**
 * Why: preparing a fight is "five enemies, names later". One click adds one creature behind the GM's screen, named
 * after its kind and numbered, so a button can be pressed as many times as there are creatures. A creature still
 * called that (`isUnnamed`) is the one the next Enter in a name field goes to.
 * Use in: CampaignPage and the GmBoard stories (GmBoard's `onAdd`), ParticipantRow (`isUnnamed`).
 * Keep out: the state change itself (`addNpc` in packages/campaign).
 */
import {
  type CampaignAction,
  type CampaignState,
  MAX_NPCS,
  countNpcs,
  freeNpcName,
  newNpcId,
} from "@wrpg/campaign";
import type { CreatureKind } from "./components/Portrait";

export const DEFAULT_NAMES: Record<CreatureKind, string> = {
  enemy: "Wróg",
  npc: "NPC",
  ally: "Sojusznik",
};

const UNNAMED = new RegExp(
  `^(${Object.values(DEFAULT_NAMES).join("|")})( \\d+)?$`,
);
/** Still has the name it was added with. */
export const isUnnamed = (name: string) => UNNAMED.test(name);

/** Adds a creature and returns its id. Undefined when the campaign has no room for another one. */
export const addCreature = (
  state: CampaignState,
  send: (action: CampaignAction) => void,
) =>
  countNpcs(state) >= MAX_NPCS
    ? undefined
    : (kind: CreatureKind) => {
        const id = newNpcId();
        send({
          type: "addNpc",
          id,
          kind,
          name: freeNpcName(state, DEFAULT_NAMES[kind]),
          initiative: null,
          health: null,
        });
        return id;
      };
