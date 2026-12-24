/**
 * Why: what the GM has shown, newest first, on the same sheet as the GM's own materials (MaterialsPanel).
 * Use in: the players' Kampania page and the GM's preview of it. Beside the creatures on a wide page, where its place stays
 * also when nothing lies there, so nothing moves when the first thing is shown; on a narrow one it is absent then.
 */
import { PlainButton, Text, Title, cx } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { plainText } from "../markdown/plainText";
import { HandoutArt } from "./HandoutArt";
import panel from "./MaterialsPanel.module.css";
import { NoteKindIcon, kindLabel } from "./NoteKindIcon";
import s from "./ShownMaterials.module.css";

export function ShownMaterials({
  campaignId,
  notes,
  onOpen,
}: {
  campaignId: string;
  gmName: string;
  notes: readonly CampaignNote[];
  onOpen: (note: CampaignNote) => void;
}) {
  return (
    <section
      className={cx(panel.panel, s.section)}
      data-empty={!notes.length || undefined}
      aria-label="Materiały na stole"
    >
      <Title order={2} className={s.title}>
        Materiały na stole
      </Title>
      {notes.length ? (
        <ul className={s.shelf} aria-label="Udostępnione materiały">
          {notes.map((note) => {
            const title = note.title || "Bez tytułu";
            return (
              <li key={note.id}>
                <PlainButton
                  className={s.item}
                  aria-label={title}
                  onClick={() => onOpen(note)}
                >
                  {note.kind === "image" ? (
                    <span
                      className={s.frame}
                      style={{
                        aspectRatio:
                          note.file?.width && note.file.height
                            ? String(note.file.width / note.file.height)
                            : "4/3",
                      }}
                    >
                      <HandoutArt campaignId={campaignId} note={note} />
                    </span>
                  ) : null}
                  <span className={s.caption}>
                    <NoteKindIcon note={note} size={18} />
                    <span>{title}</span>
                  </span>
                  {note.kind === "file" ? (
                    <Text as="span" size="sm" color="muted">
                      {kindLabel(note)}
                    </Text>
                  ) : note.text ? (
                    <Text as="span" size="sm" color="secondary">
                      {plainText(note.text)}
                    </Text>
                  ) : null}
                </PlainButton>
              </li>
            );
          })}
        </ul>
      ) : (
        <Text color="muted" size="sm">
          Tu pojawi się to, co pokaże mistrz gry.
        </Text>
      )}
    </section>
  );
}
