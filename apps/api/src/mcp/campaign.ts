/** Only project the player's view, even for an account that also runs the campaign. */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { parseStoredCharacter } from "@/domain/save/persist";
import { notesForPlayers, stateForPlayers } from "@wrpg/campaign";
import { z } from "zod";
import { sharedSave } from "../campaignRoutes";
import type { Db } from "../db";
import type { Grant } from "./access";
import { check } from "./characters";
import type { Register } from "./tools";

export function party(register: Register, db: Db, { user, scopes }: Grant) {
  function campaign(slug: string) {
    check(scopes.includes("read") && db.mcp.policy(user, slug) !== "private");
    const id = db.campaignOfCharacter(user, slug);
    const row = id && db.campaign(id);
    check(row);
    return row;
  }
  const slug = z.string();
  register(
    "get_campaign",
    "Visible allies and a summary of the party for your character",
    { slug },
    ({ slug }) => {
      check(scopes.includes("party"));
      const row = campaign(slug);
      return {
        name: row.name,
        allies: stateForPlayers(db.campaignState(row))
          .participants.filter((p) => p.kind === "ally")
          .map(({ name, health }) => ({ name, health })),
        party: db
          .campaignCharacters(row.id)
          .filter(
            (r) =>
              r.user_id !== user || db.mcp.policy(user, r.slug) !== "private",
          )
          .map(({ data }) => {
            const shared = sharedSave(data);
            const c = shared.character as Record<string, unknown>;
            const sheet = parseStoredCharacter(shared);
            const derived = sheet ? deriveCharacter(sheet) : null;
            const names = (items: unknown, key: string) =>
              Array.isArray(items)
                ? items.map((i) => i?.[key]).filter(Boolean)
                : [];
            return {
              name: c.name,
              raceId: c.raceId,
              classId: c.classId,
              pathId: c.pathId,
              experience: c.experience,
              characteristics: derived
                ? Object.fromEntries(
                    Object.entries(derived.characteristics).map(
                      ([id, stat]) => [id, stat.total],
                    ),
                  )
                : c.characteristics,
              talents: c.talentIds,
              pathOptions: c.pathOptionIds,
              abilities: derived
                ? Object.keys(derived.abilities)
                : names(c.abilities, "abilityId"),
              gear: names(c.gear, "name"),
            };
          }),
      };
    },
  );
  function visible(slug: string) {
    check(scopes.includes("notes"));
    return notesForPlayers(db.notes(campaign(slug).id));
  }
  register(
    "search_campaign_notes",
    "Search shared player notes only",
    {
      slug,
      query: z.string().default(""),
      offset: z.int().nonnegative().default(0),
    },
    ({ slug, query, offset }) =>
      visible(slug)
        .filter((n) =>
          `${n.title} ${n.text}`.toLowerCase().includes(query.toLowerCase()),
        )
        .slice(offset, offset + 40)
        .map(({ id, title, kind }) => ({ id, title, kind })),
  );
  register(
    "get_campaign_note",
    "Read one currently shared note by ID",
    { slug, id: z.string() },
    ({ slug, id }) => {
      const note = visible(slug).find((n) => n.id === id);
      check(note);
      return { id, title: note.title, text: note.text, kind: note.kind };
    },
  );
}
