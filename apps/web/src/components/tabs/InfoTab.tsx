import { ExperiencePanel } from "@/components/ExperiencePanel";
import { MadnessField, MadnessMeter } from "@/components/info/MadnessInput";
import { ProfileDetailsTile } from "@/components/info/ProfileDetailsTile";
import { CharacterNotesPanel } from "@/components/notes/CharacterNotesPanel";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { getClassPathNameById } from "@/lib/classPathCatalog";
import { getRaceOriginsById } from "@/lib/raceAbilityBook";
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  Group,
  IconButton,
  PlainButton,
  SimpleGrid,
  Stack,
  Textarea,
  UiTile,
} from "@/ui";
import { Modal, TextInput } from "@mantine/core";
import { Edit3, Sparkles, UserRound } from "lucide-react";
import { useState } from "react";
import classes from "./InfoTab.module.css";

export function InfoTab() {
  const name = useCharacterStore((state) => state.character.name);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const originId = useCharacterStore((state) => state.character.originId);
  const classId = useCharacterStore((state) => state.character.classId);
  const pathId = useCharacterStore((state) => state.character.pathId);
  const characterImageUrl = useCharacterStore(
    (state) => state.character.characterImageUrl,
  );
  const madness = useCharacterStore((state) => state.character.madness);
  const phobias = useCharacterStore((state) => state.character.phobias);
  const manias = useCharacterStore((state) => state.character.manias);
  const physicalAttributes = useCharacterStore(
    (state) => state.character.physicalAttributes,
  );
  const updateBasicInfo = useCharacterStore((state) => state.updateBasicInfo);
  const updatePhysicalAttributes = useCharacterStore(
    (state) => state.updatePhysicalAttributes,
  );
  const [characterImageModalOpened, setCharacterImageModalOpened] =
    useState(false);
  const [identityModalOpened, setIdentityModalOpened] = useState(false);
  const [characterImageDraft, setCharacterImageDraft] = useState("");

  const [nameDraft, setNameDraft] = useState(name);
  const [genderDraft, setGenderDraft] = useState(physicalAttributes.gender);

  const race = RACE_NAME[raceId as keyof typeof RACE_NAME] ?? "";
  const origin =
    getRaceOriginsById(raceId).find((origin) => origin.id === originId)?.name ??
    "";
  const characterClass = CLASS_NAME[classId as keyof typeof CLASS_NAME] ?? "";
  const path = getClassPathNameById(pathId) ?? "";

  const identityFacts: [string, string][] = [
    ["Rasa", race],
    ["Pochodzenie", origin],
    ["Klasa", characterClass],
    ["Ścieżka", path],
    ["Płeć", physicalAttributes.gender],
  ];

  const hasMadnessContent = Boolean(madness > 0 || phobias || manias);
  const characterImageInitial = name.trim().charAt(0).toUpperCase() || "?";

  const openCharacterImageModal = () => {
    setCharacterImageDraft(characterImageUrl);
    setCharacterImageModalOpened(true);
  };

  const saveCharacterImageUrl = () => {
    updateBasicInfo({ characterImageUrl: characterImageDraft.trim() });
    setCharacterImageModalOpened(false);
  };

  const openIdentityModal = () => {
    setNameDraft(name);
    setGenderDraft(physicalAttributes.gender);
    setIdentityModalOpened(true);
  };

  const cancelIdentityEdit = () => {
    setIdentityModalOpened(false);
  };

  const saveIdentityEdit = () => {
    updateBasicInfo({
      name: nameDraft.trim() || "Nowy Bohater",
    });
    updatePhysicalAttributes({
      gender: genderDraft.trim(),
    });
    setIdentityModalOpened(false);
  };

  return (
    <Stack gap="lg">
      <Modal
        opened={characterImageModalOpened}
        onClose={() => setCharacterImageModalOpened(false)}
        title="Obraz postaci"
        centered
      >
        <Stack>
          <TextInput
            label="Link do obrazu postaci"
            placeholder="https://..."
            value={characterImageDraft}
            onChange={(e) => setCharacterImageDraft(e.currentTarget.value)}
          />
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={() => setCharacterImageDraft("")}
            >
              Wyczyść
            </Button>
            <Button onClick={saveCharacterImageUrl}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={identityModalOpened}
        onClose={cancelIdentityEdit}
        title="Edytuj podstawowe informacje"
        centered
      >
        <Stack gap="sm">
          <TextInput
            label="Imię postaci"
            placeholder="Wprowadź imię postaci"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.currentTarget.value)}
          />
          <TextInput
            label="Płeć"
            placeholder="Płeć postaci"
            value={genderDraft}
            onChange={(e) => setGenderDraft(e.currentTarget.value)}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={cancelIdentityEdit}>
              Anuluj
            </Button>
            <Button onClick={saveIdentityEdit}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <div className={classes.top}>
        <PlainButton
          type="button"
          onClick={openCharacterImageModal}
          className={classes.characterImageButton}
          aria-label="Zmień obraz postaci"
        >
          {characterImageUrl ? (
            <>
              <img
                src={characterImageUrl}
                alt=""
                aria-hidden="true"
                className={classes.characterImageBackdrop}
              />
              <img
                src={characterImageUrl}
                alt={name || "Obraz postaci"}
                className={classes.characterImage}
              />
            </>
          ) : (
            <div className={classes.characterPlaceholder}>
              <span className={classes.placeholderRune} aria-hidden="true">
                ⚔
              </span>
              <span className={classes.placeholderInitial}>
                {characterImageInitial}
              </span>
            </div>
          )}
        </PlainButton>

        <UiTile
          title={name || "Bez imienia"}
          titleIcon={<UserRound size={18} />}
          collapsible={false}
          className={classes.identity}
          rightSection={
            <IconButton
              variant="subtle"
              tone="neutral"
              tooltip="Edytuj imię i płeć"
              onClick={openIdentityModal}
            >
              <Edit3 size={16} />
            </IconButton>
          }
        >
          <dl className={classes.facts}>
            {identityFacts.map(([label, value]) => (
              <div key={label} className={classes.factRow}>
                <dt>{label}</dt>
                <dd>{value || "—"}</dd>
              </div>
            ))}
          </dl>
        </UiTile>

        <div className={classes.experience}>
          <ExperiencePanel />
        </div>
      </div>

      <UiTile
        title="Szaleństwo i Obłęd"
        titleIcon={<Sparkles size={18} />}
        defaultExpanded={hasMadnessContent}
        rightSection={
          <MadnessField
            value={madness}
            onChange={(next) => updateBasicInfo({ madness: next })}
          />
        }
      >
        <Stack gap="md">
          <MadnessMeter value={madness} />
          <SimpleGrid minColWidth={240}>
            <Textarea
              label="Fobie"
              placeholder="Opisz fobie postaci..."
              minRows={2}
              value={phobias}
              onChange={(e) =>
                updateBasicInfo({ phobias: e.currentTarget.value })
              }
            />
            <Textarea
              label="Manie"
              placeholder="Opisz manie postaci..."
              minRows={2}
              value={manias}
              onChange={(e) =>
                updateBasicInfo({ manias: e.currentTarget.value })
              }
            />
          </SimpleGrid>
        </Stack>
      </UiTile>

      <CharacterNotesPanel />

      <ProfileDetailsTile />
    </Stack>
  );
}
