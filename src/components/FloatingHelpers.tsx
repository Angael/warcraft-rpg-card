import { useCharacterStore } from "@/store/characterStore";
/**
 * Why: expose quick in-app utilities that stay reachable while browsing a created character.
 * Use from: top-level app shell when `character.isCreated` is true.
 * Keep out: character persistence, tab navigation, and large feature-specific tools.
 */
import {
  Accordion,
  Button,
  Group,
  NumberInput,
  Paper,
  Text,
  Textarea,
} from "@mantine/core";
import debounce from "debounce";
import { useEffect, useMemo, useRef, useState } from "react";
import classes from "./FloatingHelpers.module.css";

type TestOutcome = {
  label: "Sukces" | "Porazka";
  degrees: number;
};

const SCRATCH_NOTES_SAVE_DEBOUNCE_MS = 1_500;

const calculateOutcome = (roll: number, target: number): TestOutcome => {
  if (roll <= target) {
    return {
      label: "Sukces",
      degrees: Math.floor((target - roll) / 10) + 1,
    };
  }

  return {
    label: "Porazka",
    degrees: Math.floor((roll - target - 1) / 10) + 1,
  };
};

export function FloatingHelpers() {
  const scratchNote = useCharacterStore(
    (state) => state.character.scratchNotes,
  );
  const updateScratchNotes = useCharacterStore(
    (state) => state.updateScratchNotes,
  );
  const [roll, setRoll] = useState<number | string>(40);
  const [target, setTarget] = useState<number | string>(55);
  const [scratchNoteDraft, setScratchNoteDraft] = useState(scratchNote);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const [isHoverOpen, setIsHoverOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeoutRef = useRef<number | null>(null);
  const scratchNoteRef = useRef(scratchNote);
  scratchNoteRef.current = scratchNote;

  useEffect(() => {
    if (!isPinnedOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!(event.target instanceof Node)) return;
      if (rootRef.current?.contains(event.target)) return;
      setIsPinnedOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isPinnedOpen]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current !== null) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setScratchNoteDraft(scratchNote);
  }, [scratchNote]);

  const queueScratchNotesSave = useMemo(
    () =>
      debounce((nextValue: string) => {
        if (nextValue === scratchNoteRef.current) return;
        updateScratchNotes(nextValue);
      }, SCRATCH_NOTES_SAVE_DEBOUNCE_MS),
    [updateScratchNotes],
  );

  useEffect(() => {
    return () => {
      queueScratchNotesSave.clear();
    };
  }, [queueScratchNotesSave]);

  const openHoverPanel = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHoverOpen(true);
  };

  const closeHoverPanel = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
    }

    hoverTimeoutRef.current = window.setTimeout(() => {
      setIsHoverOpen(false);
      hoverTimeoutRef.current = null;
    }, 120);
  };

  const hasValidInputs =
    Number.isFinite(Number(roll)) && Number.isFinite(Number(target));
  const outcome = hasValidInputs
    ? calculateOutcome(Number(roll), Number(target))
    : null;
  const isOpen = isPinnedOpen || isHoverOpen;

  return (
    <div ref={rootRef} className={classes.root}>
      <div
        className={classes.panelWrap}
        data-open={isOpen}
        aria-hidden={!isOpen}
        onMouseEnter={openHoverPanel}
        onMouseLeave={closeHoverPanel}
      >
        <Paper
          withBorder
          shadow="xl"
          radius="xl"
          p="md"
          className={classes.panel}
        >
          <Accordion
            variant="separated"
            radius="lg"
            defaultValue="success-levels"
          >
            <Accordion.Item value="success-levels">
              <Accordion.Control>Poziomy sukcesu</Accordion.Control>
              <Accordion.Panel>
                <div className={classes.sectionStack}>
                  <Group grow>
                    <NumberInput
                      label="Wynik rzutu"
                      min={0}
                      max={100}
                      value={roll}
                      onChange={setRoll}
                      clampBehavior="strict"
                    />
                    <NumberInput
                      label="Wymagany check"
                      min={0}
                      max={100}
                      value={target}
                      onChange={setTarget}
                      clampBehavior="strict"
                    />
                  </Group>

                  <Paper radius="md" px="sm" py={8} className={classes.result}>
                    {outcome ? (
                      <Group justify="space-between" gap="xs" wrap="wrap">
                        <Text size="sm" c="dimmed">
                          Wynik
                        </Text>
                        <Text fw={800} size="sm">
                          {outcome.label}: {outcome.degrees}
                        </Text>
                      </Group>
                    ) : (
                      <Text size="sm" c="dimmed">
                        Uzupelnij oba pola liczbami.
                      </Text>
                    )}
                  </Paper>
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value="scratch-notes">
              <Accordion.Control>Krotkotrwale notatki</Accordion.Control>
              <Accordion.Panel>
                <Textarea
                  value={scratchNoteDraft}
                  onChange={(event) => {
                    const nextValue = event.currentTarget.value;
                    setScratchNoteDraft(nextValue);
                    queueScratchNotesSave(nextValue);
                  }}
                  placeholder="Szybkie notatki na teraz..."
                  autosize
                  minRows={7}
                  maxRows={14}
                />
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Paper>
      </div>

      <Button
        className={classes.fab}
        radius="xl"
        size="md"
        onMouseEnter={openHoverPanel}
        onMouseLeave={closeHoverPanel}
        onFocus={openHoverPanel}
        onBlur={closeHoverPanel}
        onClick={() => setIsPinnedOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label="Pokaz helpery"
      >
        Helpery
      </Button>
    </div>
  );
}
