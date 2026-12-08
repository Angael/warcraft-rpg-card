/**
 * Why: who the character is, on one plate: portrait, name, people and calling, then whatever personal details
 * the player filled in (empty ones take no space). Looks and backstory can be long, so they open over the page.
 * Use in: InfoTab.
 */
import { classPathName } from "@/domain/engine/progression";
import {
  getWowClassNameById,
  getWowOriginNameById,
  getWowRaceNameById,
} from "@/lib/wowReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  Card,
  Group,
  IconButton,
  PlainButton,
  Popover,
  Stack,
  Text,
  TextInput,
} from "@/ui";
import { BookOpenText, ImagePlus, Pencil } from "lucide-react";
import { useState } from "react";
import { ProfileEditorDialog } from "./ProfileEditorDialog";
import s from "./ProfileTile.module.css";

function PortraitForm({ close }: { close: () => void }) {
  const url = useCharacterStore((state) => state.character.characterImageUrl);
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const [draft, setDraft] = useState(url);
  return (
    <Stack gap="sm">
      <TextInput
        label="Link do obrazu postaci"
        placeholder="https://..."
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
      />
      <Group justify="flex-end" gap="xs">
        <Button variant="default" onClick={() => setDraft("")}>
          Wyczyść
        </Button>
        <Button
          onClick={() => {
            updateBasicInfo({ characterImageUrl: draft.trim() });
            close();
          }}
        >
          Zapisz
        </Button>
      </Group>
    </Stack>
  );
}

export function ProfileTile() {
  const character = useCharacterStore((state) => state.character);
  const [editing, setEditing] = useState(false);
  const { name, characterImageUrl, physicalAttributes: body } = character;

  const filled = (facts: [string, string][]) =>
    facts.filter(([, value]) => value.trim() !== "");
  const facts = filled([
    ["Rasa", getWowRaceNameById(character.raceId) ?? ""],
    ["Pochodzenie", getWowOriginNameById(character.originId) ?? ""],
    ["Klasa", getWowClassNameById(character.classId) ?? ""],
    ["Ścieżka", classPathName(character.pathId) ?? ""],
    ["Płeć", body.gender],
    ["Rozmiar", body.size],
    ["Wiek", body.age > 0 ? String(body.age) : ""],
    ["Wzrost", body.height],
    ["Waga", body.weight],
    ["Zawód", character.profession],
    ["Przynależność", character.affiliation],
    ["Wiara / Patron", character.faithOrPatron],
  ]);
  const stories = filled([
    ["Wygląd", body.appearance],
    ["Tło", character.background],
  ]);

  return (
    <Card className={s.tile} padding={0}>
      <div className={s.layout}>
        <Popover
          title="Obraz postaci"
          width={340}
          focusField
          trigger={
            <PlainButton
              className={s.portrait}
              aria-label="Zmień obraz postaci"
            >
              {characterImageUrl ? (
                <img
                  src={characterImageUrl}
                  alt={name || "Obraz postaci"}
                  className={s.image}
                />
              ) : (
                <span className={s.placeholder}>
                  {name.trim().charAt(0).toUpperCase() || "?"}
                </span>
              )}
              <span className={s.portraitHint} aria-hidden>
                <ImagePlus size={15} />
              </span>
            </PlainButton>
          }
        >
          {(close) => <PortraitForm close={close} />}
        </Popover>

        <div className={s.body}>
          <div className={s.head}>
            <h2 className={s.name}>{name || "Bez imienia"}</h2>
            <IconButton
              tooltip="Edytuj postać"
              onClick={() => setEditing(true)}
            >
              <Pencil size={16} />
            </IconButton>
          </div>
          <dl className={s.facts}>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {stories.length > 0 ? (
            <Popover
              title={name || "Bez imienia"}
              width={560}
              placement="top-start"
              trigger={
                <PlainButton className={s.story}>
                  <BookOpenText size={15} aria-hidden />
                  <span>{stories.map(([, text]) => text).join(" ")}</span>
                </PlainButton>
              }
            >
              <Stack gap="md">
                {stories.map(([label, text]) => (
                  <div key={label}>
                    <Text size="xs" weight="bold" uppercase color="muted">
                      {label}
                    </Text>
                    <Text size="sm" className={s.storyText}>
                      {text}
                    </Text>
                  </div>
                ))}
              </Stack>
            </Popover>
          ) : null}
        </div>

        {editing ? (
          <ProfileEditorDialog onClose={() => setEditing(false)} />
        ) : null}
      </div>
    </Card>
  );
}
