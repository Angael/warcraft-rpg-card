/** A single newest-first reading shelf for the player and GM preview. */
import { PlainButton, Text, Title } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { plainText } from "../markdown/plainText";
import { HandoutArt } from "./HandoutArt";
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
  if (!notes.length) return null;
  return (
    <section className={s.section}>
      <Title order={2}>Materiały</Title>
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
    </section>
  );
}
