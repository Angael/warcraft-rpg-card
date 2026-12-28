/**
 * Why: the campaign part of the HTTP API: manage the table, run combat and resource renewal, and provide a live "something
 * changed" stream (server-sent events) that tells every open page to read the campaign again.
 * The GM is whoever created the campaign; a player is anyone with a character in it. To everybody else the
 * campaign does not exist (404).
 * Use in: createApp (app.ts), which calls `characterSaved` / `characterDeleted` when a save changes.
 * Keep out: the GM's notes (campaignNotesRoutes.ts), SQL (campaignDb.ts) and the turn rules (packages/campaign).
 */
import { randomBytes } from "node:crypto";
import {
  type CampaignAction,
  type CampaignCharacter,
  type CampaignInvite,
  type CampaignState,
  type CampaignSummary,
  type CampaignView,
  FILE_HEAD_BYTES,
  IMAGE_TYPES,
  type InviteCharacter,
  MAX_COVER_BYTES,
  MAX_NAME,
  type Participant,
  type RenewalFacts,
  type RenewalStep,
  answerStep,
  applyAction,
  canBePortrait,
  characterParticipantId,
  fightEndValues,
  fightStartStep,
  fileTypeOf,
  isAllowed,
  parseAction,
  parseResourceValues,
  parseTimePassed,
  parseXpAward,
  savedRenewalFacts,
  stateForPlayers,
  timePassedValues,
  turnEndStep,
  turnStartStep,
  turnStartedBy,
} from "@wrpg/campaign";
import type { Context, Hono } from "hono";
import { streamSSE } from "hono/streaming";
import type { CampaignRow } from "./campaignDb.ts";
import { addCampaignNotesRoutes } from "./campaignNotesRoutes.ts";
import type { Db, UserRow } from "./db.ts";
import type { NoteFiles } from "./noteFiles.ts";

const MAX_CAMPAIGNS = 20;
/** Shorter than the server's idle timeout (server.ts) and those of common proxies. */
const PING_MS = 25_000;

/** The player's own texts: other people in the campaign, the GM included, never get them. */
export const PRIVATE_TEXTS = {
  notes: [],
  scratchNotes: "",
  background: "",
  phobias: "",
  manias: "",
} as const;

/** A stored save as the others in the campaign may read it. `migration` holds the whole older save. */
export const sharedSave = (data: string) => {
  const { character } = JSON.parse(data) as {
    character: Record<string, unknown>;
  };
  const { migration: _migration, companions, ...rest } = character;
  return {
    character: {
      ...rest,
      ...PRIVATE_TEXTS,
      ...(Array.isArray(companions)
        ? {
            companions: companions.map((companion: object) => ({
              ...companion,
              note: "",
            })),
          }
        : {}),
    },
  };
};

const characterName = (data: string, fallback: string) => {
  const name = (JSON.parse(data) as { character?: { name?: unknown } })
    .character?.name;
  return typeof name === "string" && name ? name : fallback;
};

const inviteCharacter = (
  data: string,
  slug: string,
  isViewers: boolean,
): InviteCharacter => {
  const { raceId, classId, characterImageUrl } = (
    JSON.parse(data) as { character: InviteCharacter }
  ).character;
  return {
    name: characterName(data, slug),
    raceId,
    classId,
    characterImageUrl,
    ...(isViewers ? { mySlug: slug } : {}),
  };
};

const readBody = async (c: Context): Promise<Record<string, unknown>> => {
  const body: unknown = await c.req.json().catch(() => null);
  return body && typeof body === "object"
    ? (body as Record<string, unknown>)
    : {};
};

const readName = async (c: Context) => {
  const { name } = await readBody(c);
  const trimmed = typeof name === "string" ? name.trim() : "";
  return trimmed && trimmed.length <= MAX_NAME ? trimmed : null;
};

type CampaignEnv = { Variables: { user: UserRow } };

/** The picture's address; the token in it changes with every new picture, so browsers may keep it for long. */
const coverUrlOf = (campaign: CampaignRow, viaInvite = false) =>
  campaign.cover
    ? {
        coverUrl: `/api/campaigns/${
          viaInvite ? `invites/${campaign.invite_code}` : campaign.id
        }/cover?v=${campaign.cover}`,
      }
    : {};

export function addCampaignRoutes(
  app: Hono<CampaignEnv>,
  db: Db,
  files: NoteFiles,
  sessionUser: (c: Context) => UserRow | null,
) {
  const listeners = new Map<string, Set<{ isGm: boolean; wake: () => void }>>();
  const notify = (id: string, forWhom: "all" | "gm" = "all") => {
    for (const { isGm, wake } of listeners.get(id) ?? [])
      if (isGm || forWhom === "all") wake();
  };

  const characterSaved = (userId: number, slug: string) => {
    const id = db.campaignOfCharacter(userId, slug);
    if (!id) return;
    db.touchCampaign(id);
    notify(id);
  };

  const renewResources = (
    { user_id, slug }: { user_id: number; slug: string },
    edit: Parameters<Db["editResources"]>[2],
  ) => {
    if (db.editResources(user_id, slug, edit) === true)
      characterSaved(user_id, slug);
  };

  /** Counts one moment of a character's renewal on its save, then remembers it in the campaign. */
  const renewParticipant = (
    id: string,
    participantId: string,
    count: (participant: Participant, facts: RenewalFacts) => RenewalStep,
  ) => {
    const campaign = db.campaign(id);
    const participant =
      campaign &&
      db
        .campaignState(campaign)
        .participants.find((p) => p.id === participantId);
    const member = db
      .campaignMembers(id)
      .find((m) => characterParticipantId(m.user_id, m.slug) === participantId);
    if (!participant || !member) return;
    renewResources(member, (character, envelope) => {
      const facts = savedRenewalFacts(character, envelope);
      if (!facts) return {};
      const { values, renewal } = count(participant, facts);
      db.updateCampaignState(id, (state) =>
        applyAction(
          state,
          { type: "renewalCounted", participantId, renewal },
          () => "",
        ),
      );
      return values;
    });
  };

  /** What the action did to turns, counted in the order of the table: fight start, turn end, turn start, fight end. */
  const countRenewals = (
    id: string,
    action: CampaignAction,
    before: CampaignState,
    after: CampaignState,
  ) => {
    const { combat } = after;
    if (action.type === "answerRenewal")
      renewParticipant(id, action.participantId, (_participant, facts) =>
        // The state before the answer still says what is owed.
        answerStep(
          before.participants.find((p) => p.id === action.participantId) ?? {},
          facts,
          action.ruleId,
          action.yes,
        ),
      );
    if (!before.combat && combat)
      for (const { id: participantId, inCombat } of after.participants)
        if (inCombat) renewParticipant(id, participantId, fightStartStep);
    if (action.type === "endTurn" && before.combat && after !== before)
      renewParticipant(id, before.combat.activeId, turnEndStep);
    const startedId = turnStartedBy(before, action, after);
    if (combat && startedId !== null) {
      // Somebody who came in the middle of the fight opens it with their first turn.
      renewParticipant(id, startedId, fightStartStep);
      renewParticipant(id, startedId, (participant, facts) =>
        turnStartStep(participant, facts, combat.round),
      );
    }
    if (before.combat && !combat)
      for (const member of db.campaignMembers(id))
        renewResources(member, (character, envelope) => {
          const facts = savedRenewalFacts(character, envelope);
          return facts ? fightEndValues(facts) : {};
        });
  };

  const ownIds = (id: string, userId: number) =>
    db
      .campaignMembers(id)
      .filter((m) => m.user_id === userId)
      .map((m) => characterParticipantId(m.user_id, m.slug));

  /** The campaign in the URL if the user belongs to it, else null. */
  const openCampaign = (c: Context<CampaignEnv>) => {
    const { id: userId } = c.get("user");
    const campaign = db.campaign(c.req.param("id") ?? "");
    if (!campaign) return null;
    const isGm = campaign.gm_user_id === userId;
    const owned = isGm ? [] : ownIds(campaign.id, userId);
    return isGm || owned.length ? { campaign, isGm, owned } : null;
  };

  const view = (campaign: CampaignRow, userId: number): CampaignView => {
    const isGm = campaign.gm_user_id === userId;
    const state = db.campaignState(campaign);
    const notes = db.notesVersions(campaign.id);
    return {
      id: campaign.id,
      name: campaign.name,
      role: isGm ? "gm" : "player",
      gmName: campaign.gm_name ?? "Mistrz gry",
      ...coverUrlOf(campaign),
      ...(isGm ? { inviteCode: campaign.invite_code } : {}),
      version: campaign.version,
      notesVersion: isGm ? notes.version : notes.shared_version,
      state: isGm ? state : stateForPlayers(state),
      characters: db
        .campaignCharacters(campaign.id)
        .map((row): CampaignCharacter => {
          const isMine = row.user_id === userId;
          const resourceEdits = isMine
            ? db.resourceEdits(row.user_id, row.slug)
            : [];
          return {
            participantId: characterParticipantId(row.user_id, row.slug),
            ownerName: row.user_name ?? "Gracz",
            isMine,
            name: characterName(row.data, row.slug),
            savedAt: row.saved_at,
            ...(resourceEdits.length ? { resourceEdits } : {}),
          };
        }),
    };
  };
  const sendView = (c: Context<CampaignEnv>, id: string) => {
    const campaign = db.campaign(id);
    if (!campaign) return c.json({ error: "not found" }, 404);
    return c.json(view(campaign, c.get("user").id));
  };
  const notFound = (c: Context) => c.json({ error: "not found" }, 404);
  const forbidden = (c: Context) => c.json({ error: "forbidden" }, 403);

  // Before the sign-in check: an invited player should see what they are signing in for. The code is the secret.
  app.get("/api/campaigns/invites/:code", (c) => {
    const campaign = db.campaignByInvite(c.req.param("code"));
    if (!campaign) return notFound(c);
    const viewer = sessionUser(c)?.id;
    return c.json({
      id: campaign.id,
      name: campaign.name,
      gmName: campaign.gm_name ?? "Mistrz gry",
      ...coverUrlOf(campaign, true),
      characters: db
        .campaignCharacters(campaign.id)
        .map(({ data, slug, user_id }) =>
          inviteCharacter(data, slug, user_id === viewer),
        ),
    } satisfies CampaignInvite);
  });

  const sendCover = async (campaign: CampaignRow | null) => {
    if (!campaign?.cover) return null;
    const file = Bun.file(files.coverPath(campaign.id));
    if (!(await file.exists())) return null;
    const type =
      fileTypeOf(
        new Uint8Array(await file.slice(0, FILE_HEAD_BYTES).arrayBuffer()),
      ) ?? "application/octet-stream";
    return new Response(file, {
      headers: {
        "Content-Type": type,
        "X-Content-Type-Options": "nosniff",
        // The URL carries the picture's token: a new picture is a new URL.
        "Cache-Control": "private, max-age=604800, immutable",
      },
    });
  };

  app.get(
    "/api/campaigns/invites/:code/cover",
    async (c) =>
      (await sendCover(db.campaignByInvite(c.req.param("code")))) ??
      notFound(c),
  );

  app.use("/api/campaigns/*", async (c, next) => {
    const user = sessionUser(c);
    if (!user) return c.json({ error: "unauthorized" }, 401);
    c.set("user", user);
    await next();
  });

  app.get("/api/campaigns", (c) => {
    const { id: userId } = c.get("user");
    return c.json(
      db.listCampaigns(userId).map((campaign): CampaignSummary => {
        const members = db.campaignMembers(campaign.id);
        return {
          id: campaign.id,
          name: campaign.name,
          role: campaign.gm_user_id === userId ? "gm" : "player",
          gmName: campaign.gm_name ?? "Mistrz gry",
          ...coverUrlOf(campaign),
          characterCount: members.length,
          inCombat: db.campaignState(campaign).combat !== null,
          mySlugs: members
            .filter((m) => m.user_id === userId)
            .map((m) => m.slug),
        };
      }),
    );
  });

  app.post("/api/campaigns", async (c) => {
    const name = await readName(c);
    if (!name) return c.json({ error: "bad name" }, 400);
    const { id: userId } = c.get("user");
    const running = db
      .listCampaigns(userId)
      .filter((campaign) => campaign.gm_user_id === userId);
    if (running.length >= MAX_CAMPAIGNS)
      return c.json({ error: "too many campaigns" }, 409);
    return sendView(c, db.createCampaign(name, userId));
  });

  app.post("/api/campaigns/invites/:code", async (c) => {
    const campaign = db.campaignByInvite(c.req.param("code"));
    const { slug } = await readBody(c);
    const { id: userId } = c.get("user");
    if (
      !campaign ||
      typeof slug !== "string" ||
      db.getCharacter(userId, slug) === null
    )
      return notFound(c);
    const current = db.campaignOfCharacter(userId, slug);
    if (current && current !== campaign.id)
      return c.json({ error: "character is in another campaign" }, 409);
    if (!current) {
      db.addCampaignCharacter(campaign.id, userId, slug);
      notify(campaign.id);
    }
    return sendView(c, campaign.id);
  });

  app.get("/api/campaigns/:id", (c) => {
    const open = openCampaign(c);
    return open ? sendView(c, open.campaign.id) : notFound(c);
  });

  app.patch("/api/campaigns/:id", async (c) => {
    const open = openCampaign(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    const name = await readName(c);
    if (!name) return c.json({ error: "bad name" }, 400);
    const { id } = open.campaign;
    db.renameCampaign(id, name);
    notify(id);
    return sendView(c, id);
  });

  app.delete("/api/campaigns/:id", async (c) => {
    const open = openCampaign(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    db.deleteCampaign(open.campaign.id);
    await files.removeCampaign(open.campaign.id);
    notify(open.campaign.id);
    return c.body(null, 204);
  });

  app.get("/api/campaigns/:id/cover", async (c) => {
    const open = openCampaign(c);
    return (open && (await sendCover(open.campaign))) ?? notFound(c);
  });

  /** The campaign's picture: the bare image as the body. Only pictures, checked by their bytes (never SVG). */
  app.put("/api/campaigns/:id/cover", async (c) => {
    const open = openCampaign(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    if (Number(c.req.header("content-length")) > MAX_COVER_BYTES)
      return c.json({ error: "too large" }, 413);
    const bytes = new Uint8Array(await c.req.arrayBuffer());
    if (bytes.length > MAX_COVER_BYTES)
      return c.json({ error: "too large" }, 413);
    const type = bytes.length ? fileTypeOf(bytes) : null;
    if (!type || !(IMAGE_TYPES as readonly string[]).includes(type))
      return c.json({ error: "unsupported type" }, 415);
    const { id } = open.campaign;
    await files.saveCover(id, bytes);
    db.setCampaignCover(id, randomBytes(6).toString("base64url"));
    notify(id);
    return sendView(c, id);
  });

  app.delete("/api/campaigns/:id/cover", async (c) => {
    const open = openCampaign(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    const { id } = open.campaign;
    await files.removeCover(id);
    db.setCampaignCover(id, null);
    notify(id);
    return sendView(c, id);
  });

  app.post("/api/campaigns/:id/invite", (c) => {
    const open = openCampaign(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    db.replaceInvite(open.campaign.id);
    return sendView(c, open.campaign.id);
  });

  app.post("/api/campaigns/:id/actions", async (c) => {
    const open = openCampaign(c);
    if (!open) return notFound(c);
    const action = parseAction(await readBody(c));
    if (!action) return c.json({ error: "bad action" }, 400);
    const { id } = open.campaign;
    const actor = { isGm: open.isGm, ownIds: ownIds(id, c.get("user").id) };
    if (!isAllowed(action, actor)) return forbidden(c);
    if (
      action.type === "updateNpc" &&
      action.portraitNoteId &&
      !db
        .notes(id)
        .some(
          (note) => note.id === action.portraitNoteId && canBePortrait(note),
        )
    )
      return notFound(c);
    const transition: {
      states?: { before: CampaignState; after: CampaignState };
    } = {};
    db.updateCampaignState(id, (before) => {
      const after = applyAction(before, action, () =>
        randomBytes(6).toString("base64url"),
      );
      transition.states = { before, after };
      return after;
    });
    if (transition.states)
      countRenewals(
        id,
        action,
        transition.states.before,
        transition.states.after,
      );
    notify(id);
    return sendView(c, id);
  });

  const memberInUrl = (c: Context, id: string) =>
    db
      .campaignMembers(id)
      .find(
        (m) =>
          characterParticipantId(m.user_id, m.slug) ===
          c.req.param("participantId"),
      );

  app.get("/api/campaigns/:id/characters/:participantId", (c) => {
    const open = openCampaign(c);
    const member = open && memberInUrl(c, open.campaign.id);
    const data = member && db.getCharacter(member.user_id, member.slug);
    return data ? c.json(sharedSave(data)) : notFound(c);
  });

  app.patch(
    "/api/campaigns/:id/characters/:participantId/resources",
    async (c) => {
      const values = parseResourceValues(await readBody(c));
      const open = openCampaign(c);
      const member = open && memberInUrl(c, open.campaign.id);
      if (!open || !member) return notFound(c);
      if (!open.isGm) return forbidden(c);
      if (!values) return c.json({ error: "bad resources" }, 400);
      const result = db.editResources(member.user_id, member.slug, values);
      if (result === false) return c.json({ error: "old save format" }, 409);
      if (result === true) characterSaved(member.user_id, member.slug);
      return sendView(c, open.campaign.id);
    },
  );

  // The GM awards session XP to some of the characters. It waits in each save until its player takes it.
  app.post("/api/campaigns/:id/xp", async (c) => {
    const award = parseXpAward(await readBody(c));
    const open = openCampaign(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    if (!award) return c.json({ error: "bad award" }, 400);
    const members = db
      .campaignMembers(open.campaign.id)
      .filter((m) =>
        award.participantIds.includes(
          characterParticipantId(m.user_id, m.slug),
        ),
      );
    if (members.length !== award.participantIds.length) return notFound(c);
    for (const member of members)
      if (db.awardXp(member.user_id, member.slug, award.xp))
        characterSaved(member.user_id, member.slug);
    return sendView(c, open.campaign.id);
  });

  app.post("/api/campaigns/:id/time", async (c) => {
    const elapsed = parseTimePassed(await readBody(c));
    const open = openCampaign(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    if (!elapsed) return c.json({ error: "bad elapsed time" }, 400);
    const { id } = open.campaign;
    const before = db.campaignState(open.campaign);
    // Recorded first, so a sheet that sees its renewed save already knows why.
    db.updateCampaignState(id, (state) =>
      applyAction(
        state,
        { type: "timePassed", ...elapsed, at: Date.now() },
        () => "",
      ),
    );
    for (const member of db.campaignMembers(id)) {
      renewResources(member, (character, envelope) => {
        const facts = savedRenewalFacts(character, envelope);
        return facts ? timePassedValues(facts, elapsed, before.clock) : {};
      });
    }
    notify(id);
    return sendView(c, id);
  });

  app.delete("/api/campaigns/:id/characters/:participantId", (c) => {
    const open = openCampaign(c);
    const member = open && memberInUrl(c, open.campaign.id);
    if (!open || !member) return notFound(c);
    if (!open.isGm && member.user_id !== c.get("user").id) return forbidden(c);
    db.removeCampaignCharacter(open.campaign.id, member.user_id, member.slug);
    notify(open.campaign.id);
    return c.body(null, 204);
  });

  addCampaignNotesRoutes(app, db, files, {
    open: openCampaign,
    changed: (id, forWhom) => {
      db.touchCampaign(id);
      notify(id, forWhom);
    },
  });

  // Carries no data, only "read it again": the read checks access each time. The first event is sent at
  // once, so a page that lost the connection catches up when the browser reconnects.
  app.get("/api/campaigns/:id/events", (c) => {
    const open = openCampaign(c);
    if (!open) return notFound(c);
    const { id } = open.campaign;
    return streamSSE(c, async (stream) => {
      let changed = true;
      let wake = () => {};
      const listener = {
        isGm: open.isGm,
        wake: () => {
          changed = true;
          wake();
        },
      };
      const set = listeners.get(id) ?? new Set();
      listeners.set(id, set.add(listener));
      stream.onAbort(() => {
        set.delete(listener);
        if (!set.size && listeners.get(id) === set) listeners.delete(id);
        wake();
      });
      while (!stream.aborted) {
        const event = changed ? "changed" : "ping";
        changed = false;
        await stream.writeSSE({ event, data: "1" });
        if (changed || stream.aborted) continue;
        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, PING_MS);
          wake = () => {
            clearTimeout(timer);
            resolve();
          };
        });
      }
    });
  });

  return {
    characterSaved,
    /** Deletes the save through `remove` and takes the character out of its campaign. */
    characterDeleted: (userId: number, slug: string, remove: () => void) => {
      const id = db.campaignOfCharacter(userId, slug);
      remove();
      if (!id) return;
      db.syncCampaignMembers(id);
      notify(id);
    },
  };
}
