/**
 * Why: storage of campaigns: name, GM, invite code, the state JSON (packages/campaign) and which saved
 * characters belong to them. A character is in at most one campaign; deleting its save takes it out.
 * `version` grows with every change anyone in the campaign can see, saves of its characters included.
 * Use in: openDb (db.ts) adds these next to the character queries.
 * Keep out: who may do what (campaignRoutes.ts) and the turn rules (packages/campaign).
 */
import type { Database } from "bun:sqlite";
import {
  type CampaignState,
  type CombatState,
  EMPTY_CAMPAIGN_STATE,
  type ResourceEdit,
  characterParticipantId,
  normalizeBattle,
  syncCharacters,
} from "@wrpg/campaign";
import { uniqueFriendlyId } from "./friendlyId.ts";

export interface CampaignRow {
  id: string;
  name: string;
  gm_user_id: number;
  gm_name: string | null;
  invite_code: string;
  state: string;
  version: number;
  /** Token of the campaign's picture (changes with each new one); null = none. */
  cover: string | null;
}

export interface CampaignCharacterRow {
  user_id: number;
  slug: string;
  data: string;
  saved_at: string;
  user_name: string | null;
}

/** Campaign ids are in every campaign URL; invite codes are secrets, so longer. */
const CAMPAIGN_ID_LENGTH = 10;
const INVITE_CODE_LENGTH = 12;

export function campaignQueries(db: Database) {
  db.run(`CREATE TABLE IF NOT EXISTS campaigns (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    gm_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    invite_code TEXT NOT NULL UNIQUE,
    state TEXT NOT NULL,
    version INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`);
  const campaignColumns = db
    .query<{ name: string }, []>("PRAGMA table_info(campaigns)")
    .all();
  if (!campaignColumns.some(({ name }) => name === "cover"))
    db.run("ALTER TABLE campaigns ADD COLUMN cover TEXT");
  db.run(`CREATE TABLE IF NOT EXISTS campaign_characters (
    user_id INTEGER NOT NULL,
    slug TEXT NOT NULL,
    campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, slug),
    FOREIGN KEY (user_id, slug) REFERENCES characters(user_id, slug) ON DELETE CASCADE
  )`);
  db.run(
    "CREATE INDEX IF NOT EXISTS campaign_characters_campaign ON campaign_characters (campaign_id)",
  );

  db.run(`CREATE TABLE IF NOT EXISTS campaign_resource_edits (
    user_id INTEGER NOT NULL,
    slug TEXT NOT NULL,
    field TEXT NOT NULL,
    value INTEGER NOT NULL,
    rev INTEGER NOT NULL,
    PRIMARY KEY (user_id, slug, field),
    FOREIGN KEY (user_id, slug) REFERENCES campaign_characters(user_id, slug) ON DELETE CASCADE
  )`);
  const resourceEditsStmt = db.query<ResourceEdit, [number, string]>(
    "SELECT field, value, rev FROM campaign_resource_edits WHERE user_id = ? AND slug = ?",
  );
  // The server's last write of a character's live battle state, reapplied like the resource edits above.
  db.run(`CREATE TABLE IF NOT EXISTS campaign_battle_edits (
    user_id INTEGER NOT NULL,
    slug TEXT NOT NULL,
    battle TEXT NOT NULL,
    rev INTEGER NOT NULL,
    PRIMARY KEY (user_id, slug),
    FOREIGN KEY (user_id, slug) REFERENCES campaign_characters(user_id, slug) ON DELETE CASCADE
  )`);
  const battleEditStmt = db.query<
    { battle: string; rev: number },
    [number, string]
  >("SELECT battle, rev FROM campaign_battle_edits WHERE user_id = ? AND slug = ?");
  const upsertBattleEditStmt = db.query<
    unknown,
    [number, string, string, number]
  >(`
    INSERT INTO campaign_battle_edits (user_id, slug, battle, rev) VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id, slug) DO UPDATE SET battle = excluded.battle, rev = excluded.rev
  `);
  const upsertResourceEditStmt = db.query<
    unknown,
    [number, string, string, number, number]
  >(`
    INSERT INTO campaign_resource_edits (user_id, slug, field, value, rev) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id, slug, field) DO UPDATE SET value = excluded.value, rev = excluded.rev
  `);

  const SELECT = `SELECT c.id, c.name, c.gm_user_id, u.name AS gm_name, c.invite_code, c.state, c.version, c.cover
    FROM campaigns c JOIN users u ON u.id = c.gm_user_id`;
  const byIdStmt = db.query<CampaignRow, [string]>(`${SELECT} WHERE c.id = ?`);
  const byInviteStmt = db.query<CampaignRow, [string]>(
    `${SELECT} WHERE c.invite_code = ?`,
  );
  const listStmt = db.query<CampaignRow, [number, number]>(
    `${SELECT} WHERE c.gm_user_id = ? OR c.id IN (
      SELECT campaign_id FROM campaign_characters WHERE user_id = ?)
    ORDER BY c.created_at DESC`,
  );
  const insertStmt = db.query<
    unknown,
    [string, string, number, string, string]
  >(
    "INSERT INTO campaigns (id, name, gm_user_id, invite_code, state) VALUES (?, ?, ?, ?, ?)",
  );
  const deleteStmt = db.query<unknown, [string]>(
    "DELETE FROM campaigns WHERE id = ?",
  );
  const renameStmt = db.query<unknown, [string, string]>(
    "UPDATE campaigns SET name = ?, version = version + 1 WHERE id = ?",
  );
  const coverStmt = db.query<unknown, [string | null, string]>(
    "UPDATE campaigns SET cover = ?, version = version + 1 WHERE id = ?",
  );
  const inviteStmt = db.query<unknown, [string, string]>(
    "UPDATE campaigns SET invite_code = ?, version = version + 1 WHERE id = ?",
  );
  const newInviteCode = () =>
    uniqueFriendlyId(INVITE_CODE_LENGTH, (code) => !!byInviteStmt.get(code));
  const stateStmt = db.query<unknown, [string, string]>(
    "UPDATE campaigns SET state = ?, version = version + 1 WHERE id = ?",
  );
  const touchStmt = db.query<unknown, [string]>(
    "UPDATE campaigns SET version = version + 1 WHERE id = ?",
  );
  const charactersStmt = db.query<CampaignCharacterRow, [string]>(
    `SELECT m.user_id, m.slug, c.data, c.saved_at, u.name AS user_name
    FROM campaign_characters m
    JOIN characters c ON c.user_id = m.user_id AND c.slug = m.slug
    JOIN users u ON u.id = m.user_id
    WHERE m.campaign_id = ? ORDER BY m.rowid`,
  );
  const membersStmt = db.query<{ user_id: number; slug: string }, [string]>(
    "SELECT user_id, slug FROM campaign_characters WHERE campaign_id = ? ORDER BY rowid",
  );
  const campaignOfStmt = db.query<{ campaign_id: string }, [number, string]>(
    "SELECT campaign_id FROM campaign_characters WHERE user_id = ? AND slug = ?",
  );
  const joinStmt = db.query<unknown, [number, string, string]>(
    "INSERT INTO campaign_characters (user_id, slug, campaign_id) VALUES (?, ?, ?)",
  );
  const leaveStmt = db.query<unknown, [number, string]>(
    "DELETE FROM campaign_characters WHERE user_id = ? AND slug = ?",
  );

  const members = (id: string) => membersStmt.all(id);
  const readState = (row: CampaignRow): CampaignState => ({
    ...EMPTY_CAMPAIGN_STATE,
    ...(JSON.parse(row.state) as Partial<CampaignState>),
  });

  /** Rewrites the state through `change`; the version grows only when something changed. */
  const updateState = db.transaction(
    (id: string, change: (state: CampaignState) => CampaignState): void => {
      const row = byIdStmt.get(id);
      if (!row) return;
      const state = readState(row);
      const next = change(state);
      if (next !== state) stateStmt.run(JSON.stringify(next), id);
    },
  );
  /** Makes the state's list of characters equal to the members. */
  const syncMembers = (id: string) =>
    updateState.immediate(id, (state) =>
      syncCharacters(
        state,
        members(id).map((m) => characterParticipantId(m.user_id, m.slug)),
      ),
    );

  return {
    resourceEdits: (userId: number, slug: string) =>
      resourceEditsStmt.all(userId, slug),
    rememberResourceEdit: (
      userId: number,
      slug: string,
      { field, value, rev }: ResourceEdit,
    ) => {
      upsertResourceEditStmt.run(userId, slug, field, value, rev);
    },
    /** The server's last battle state for the character, cleaned; null when it never wrote one. */
    battleEdit: (
      userId: number,
      slug: string,
    ): { battle: CombatState; rev: number } | null => {
      const row = battleEditStmt.get(userId, slug);
      if (!row) return null;
      let stored: unknown;
      try {
        stored = JSON.parse(row.battle);
      } catch {
        return null;
      }
      return { battle: normalizeBattle(stored), rev: row.rev };
    },
    rememberBattleEdit: (
      userId: number,
      slug: string,
      battle: CombatState,
      rev: number,
    ) => {
      upsertBattleEditStmt.run(userId, slug, JSON.stringify(battle), rev);
    },
    campaign: (id: string): CampaignRow | null => byIdStmt.get(id) ?? null,
    campaignByInvite: (code: string): CampaignRow | null =>
      byInviteStmt.get(code) ?? null,
    /** Campaigns the user runs or has a character in, newest first. */
    listCampaigns: (userId: number) => listStmt.all(userId, userId),
    campaignState: readState,
    campaignMembers: members,
    /** The members with their saves and owners' names. */
    campaignCharacters: (id: string) => charactersStmt.all(id),
    /** The campaign a saved character is in. */
    campaignOfCharacter: (userId: number, slug: string): string | null =>
      campaignOfStmt.get(userId, slug)?.campaign_id ?? null,
    createCampaign: (name: string, gmUserId: number): string => {
      const id = uniqueFriendlyId(
        CAMPAIGN_ID_LENGTH,
        (key) => !!byIdStmt.get(key),
      );
      insertStmt.run(
        id,
        name,
        gmUserId,
        newInviteCode(),
        JSON.stringify(EMPTY_CAMPAIGN_STATE),
      );
      return id;
    },
    deleteCampaign: (id: string) => {
      deleteStmt.run(id);
    },
    renameCampaign: (id: string, name: string) => {
      renameStmt.run(name, id);
    },
    /** `token` names the new picture (null: no picture). */
    setCampaignCover: (id: string, token: string | null) => {
      coverStmt.run(token, id);
    },
    replaceInvite: (id: string) => {
      inviteStmt.run(newInviteCode(), id);
    },
    updateCampaignState: (
      id: string,
      change: (state: CampaignState) => CampaignState,
    ) => updateState.immediate(id, change),
    touchCampaign: (id: string) => {
      touchStmt.run(id);
    },
    /** The save must exist and not be in a campaign yet. */
    addCampaignCharacter: (id: string, userId: number, slug: string) => {
      joinStmt.run(userId, slug, id);
      syncMembers(id);
    },
    removeCampaignCharacter: (id: string, userId: number, slug: string) => {
      leaveStmt.run(userId, slug);
      syncMembers(id);
    },
    syncCampaignMembers: syncMembers,
  };
}
