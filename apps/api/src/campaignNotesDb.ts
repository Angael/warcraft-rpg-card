/**
 * Why: storage of the GM's notes (packages/campaign `notes.ts`): one row per note, in the order of the tree, and two
 * counters, one that grows with every change and one only when the players see a difference.
 * Use in: openDb (db.ts). Keep out: the edits themselves (packages/campaign), access (campaignNotesRoutes.ts) and
 * file contents (noteFiles.ts).
 */
import type { Database } from "bun:sqlite";
import {
  type CampaignNote,
  type NoteFileType,
  canBePortrait,
} from "@wrpg/campaign";

interface NoteRow {
  id: string;
  parent_id: string | null;
  kind: CampaignNote["kind"];
  title: string;
  text: string;
  shared_at: string | null;
  file_type: NoteFileType | null;
  file_size: number | null;
  width: number | null;
  height: number | null;
  /** JSON: a picture's map, drawing and whether the players get the drawing. */
  extra: string | null;
}

type Extra = Pick<CampaignNote, "map" | "drawing" | "drawingHidden"> & {
  delivery?: { recipient: string; sharedAt: string };
};
// Keep the public shared_at column empty for private deliveries.
const extraOf = ({
  map,
  drawing,
  drawingHidden,
  recipient,
  sharedAt,
}: CampaignNote) =>
  map || drawing || drawingHidden || recipient
    ? JSON.stringify({
        map,
        drawing,
        drawingHidden,
        ...(recipient && sharedAt ? { delivery: { recipient, sharedAt } } : {}),
      } satisfies Extra)
    : null;

const fromRow = (row: NoteRow): CampaignNote => {
  const { delivery, ...extra }: Extra = row.extra ? JSON.parse(row.extra) : {};
  return {
    id: row.id,
    parentId: row.parent_id,
    kind: row.kind,
    title: row.title,
    text: row.text,
    sharedAt: row.shared_at,
    ...(row.file_type
      ? {
          file: {
            type: row.file_type,
            size: row.file_size ?? 0,
            ...(row.width && row.height
              ? { width: row.width, height: row.height }
              : {}),
          },
        }
      : {}),
    ...extra,
    ...delivery,
  };
};

export interface NotesChange {
  notes: CampaignNote[];
  version: number;
  removed: CampaignNote[];
  /** The players see something else than before. */
  forPlayers: boolean;
}

export function campaignNotesQueries(
  db: Database,
  withdraw: (id: string, noteIds: ReadonlySet<string>) => void,
) {
  // No foreign key on the parent: the whole list is checked by applyNoteEdit and written in one transaction.
  db.run(`CREATE TABLE IF NOT EXISTS campaign_notes (
    campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    id TEXT NOT NULL,
    parent_id TEXT,
    position INTEGER NOT NULL,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    text TEXT NOT NULL,
    shared_at TEXT,
    file_type TEXT,
    file_size INTEGER,
    width INTEGER,
    height INTEGER,
    PRIMARY KEY (campaign_id, id)
  )`);
  // Added after the table: older databases get the column here.
  const columns = db
    .query<{ name: string }, []>("PRAGMA table_info(campaign_notes)")
    .all();
  if (!columns.some(({ name }) => name === "extra"))
    db.run("ALTER TABLE campaign_notes ADD COLUMN extra TEXT");
  db.run(`CREATE TABLE IF NOT EXISTS campaign_notes_versions (
    campaign_id TEXT PRIMARY KEY REFERENCES campaigns(id) ON DELETE CASCADE,
    version INTEGER NOT NULL,
    shared_version INTEGER NOT NULL
  )`);

  const allStmt = db.query<NoteRow, [string]>(
    `SELECT id, parent_id, kind, title, text, shared_at, file_type, file_size, width, height, extra
    FROM campaign_notes WHERE campaign_id = ? ORDER BY position`,
  );
  const upsertStmt = db.query<
    unknown,
    [
      string,
      string,
      string | null,
      number,
      string,
      string,
      string,
      string | null,
      string | null,
      number | null,
      number | null,
      number | null,
      string | null,
    ]
  >(`INSERT OR REPLACE INTO campaign_notes (campaign_id, id, parent_id, position, kind, title, text, shared_at,
      file_type, file_size, width, height, extra) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const moveStmt = db.query<unknown, [number, string, string]>(
    "UPDATE campaign_notes SET position = ? WHERE campaign_id = ? AND id = ?",
  );
  const deleteStmt = db.query<unknown, [string, string]>(
    "DELETE FROM campaign_notes WHERE campaign_id = ? AND id = ?",
  );
  const versionsStmt = db.query<
    { version: number; shared_version: number },
    [string]
  >(
    "SELECT version, shared_version FROM campaign_notes_versions WHERE campaign_id = ?",
  );
  const growStmt = db.query<unknown, [string, number, number]>(`
    INSERT INTO campaign_notes_versions (campaign_id, version, shared_version) VALUES (?, 1, ?)
    ON CONFLICT(campaign_id) DO UPDATE SET version = version + 1, shared_version = shared_version + ?`);

  const notes = (id: string) => allStmt.all(id).map(fromRow);
  const versions = (id: string) =>
    versionsStmt.get(id) ?? { version: 0, shared_version: 0 };

  return {
    notes,
    notesVersions: versions,
    /** Rewrites the notes through `change` and stores only the rows that differ. */
    updateNotes: db.transaction(
      (
        campaignId: string,
        change: (notes: CampaignNote[]) => CampaignNote[],
      ): NotesChange => {
        const before = notes(campaignId);
        const after = change(before);
        if (after === before)
          return {
            notes: before,
            version: versions(campaignId).version,
            removed: [],
            forPlayers: false,
          };
        const old = new Map(before.map((note, i) => [note.id, { note, i }]));
        let forPlayers = false;
        for (const [position, note] of after.entries()) {
          const was = old.get(note.id);
          old.delete(note.id);
          if (was?.note === note) {
            if (was.i !== position) moveStmt.run(position, campaignId, note.id);
            continue;
          }
          forPlayers ||= Boolean(note.sharedAt || was?.note.sharedAt);
          upsertStmt.run(
            campaignId,
            note.id,
            note.parentId,
            position,
            note.kind,
            note.title,
            note.text,
            note.recipient ? null : note.sharedAt,
            note.file?.type ?? null,
            note.file?.size ?? null,
            note.file?.width ?? null,
            note.file?.height ?? null,
            extraOf(note),
          );
        }
        const removed = [...old.values()].map(({ note }) => note);
        for (const { id } of removed) deleteStmt.run(campaignId, id);
        forPlayers ||= removed.some((note) => note.sharedAt !== null);
        // Revoke references inside the same transaction, including children of a removed folder.
        if (forPlayers) {
          const visible = new Set(after.filter(canBePortrait).map((n) => n.id));
          const withdrawn = new Set(
            before
              .filter((n) => canBePortrait(n) && !visible.has(n.id))
              .map((n) => n.id),
          );
          if (withdrawn.size) withdraw(campaignId, withdrawn);
        }
        const grow = forPlayers ? 1 : 0;
        growStmt.run(campaignId, grow, grow);
        return {
          notes: after,
          version: versions(campaignId).version,
          removed,
          forPlayers,
        };
      },
    ).immediate,
  };
}
