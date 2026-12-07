/** Checks talent and path mutations through the public store and current save format. */
import {
  parseStoredCharacter,
  serializeCharacterForExport,
} from "@/domain/save/persist";
import { createDefaultCharacter } from "@/types/character";
import { expect, it, vi } from "vitest";
import { useCharacterStore } from "./characterStore";

const { mentalista } = vi.hoisted(() => ({
  mentalista: "pathOption:kaplan:mentalista:1:naginanie_woli",
}));

vi.mock("@wrpg/handbook", async (importOriginal) => {
  const handbook = await importOriginal<typeof import("@wrpg/handbook")>();
  const mentalistaGrants = handbook.HANDBOOK_GRANTS.grants[mentalista] ?? [];
  const grants = mentalistaGrants.map((grant): typeof grant =>
    grant.kind === "talentAlternative"
      ? {
          ...grant,
          grants: [
            ...grant.grants,
            { kind: "characteristicChoice", id: "alternative_stat", amount: 1 },
          ],
        }
      : grant,
  );
  return {
    ...handbook,
    HANDBOOK_GRANTS: {
      ...handbook.HANDBOOK_GRANTS,
      grants: {
        ...handbook.HANDBOOK_GRANTS.grants,
        [mentalista]: [
          ...grants,
          { kind: "characteristicChoice", id: "path_stat", amount: 1 },
        ],
      },
    },
  };
});

const priest = createDefaultCharacter();
const mentalistaCharacter = {
  ...priest,
  classId: "class:kaplan",
  pathId: "classPath:kaplan:mentalista",
  experience: { ...priest.experience, level: 10 },
} as const;

it("removes a foreign talent and its grant choices when the offering path pick is cleared", () => {
  const pathLevelId = "pathLevel:kaplan:opiekun_swietych_plomieni:9";
  const pathOptionId =
    "pathOption:kaplan:opiekun_swietych_plomieni:9:pocisk_zlotych_plomieni";
  const foreignTalentId = "talent:mag:10:specjalizacja_w_magii_ognia";
  const nativeTalentId = "talent:kaplan:10:zawierzenie_swiatlu";
  const talentKey = `${foreignTalentId}/choice`;
  useCharacterStore.setState({
    character: {
      ...mentalistaCharacter,
      pathId: "classPath:kaplan:opiekun_swietych_plomieni",
      pathOptionIds: [pathOptionId],
      talentIds: [nativeTalentId, foreignTalentId],
      grantChoices: { [talentKey]: "choice" },
    },
  });
  const store = useCharacterStore.getState();
  store.setPathLevelPicks(pathLevelId, []);
  const character = useCharacterStore.getState().character;
  expect(character.talentIds).toEqual([nativeTalentId]);
  expect(character.grantChoices).not.toHaveProperty(talentKey);
});

it("clears the alternative's choice and leaves the path option's own choice", () => {
  const pathKey = `${mentalista}/path_stat`;
  const alternativeKey = `${mentalista}/alternative_stat`;
  useCharacterStore.setState({
    character: {
      ...mentalistaCharacter,
      grantChoices: { [pathKey]: "STR" },
    },
  });
  const store = useCharacterStore.getState();
  store.setTalentPick(10, mentalista, { [alternativeKey]: "INT" });
  expect(useCharacterStore.getState().character.talentIds).toEqual([
    mentalista,
  ]);
  store.setTalentPick(10, null);
  const character = useCharacterStore.getState().character;
  expect(character.talentIds).toEqual([]);
  expect(character.grantChoices).toEqual({ [pathKey]: "STR" });
});

it("round-trips an alternative as a talent pick", () => {
  const save = serializeCharacterForExport({
    ...mentalistaCharacter,
    talentIds: [mentalista],
  });
  expect(parseStoredCharacter(JSON.parse(save))?.talentIds).toEqual([
    mentalista,
  ]);
});
