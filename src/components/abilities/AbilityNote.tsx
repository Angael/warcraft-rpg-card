import { Textarea } from "@mantine/core";
import debounce from "debounce";
import { useMemo, useRef } from "react";

const NOTE_COMMIT_DEBOUNCE_MS = 400;

interface AbilityNoteProps {
  initialValue?: string;
  onCommit: (value: string) => void;
}

export function AbilityNote({ initialValue = "", onCommit }: AbilityNoteProps) {
  const lastCommittedRef = useRef(initialValue);
  const onCommitRef = useRef(onCommit);
  onCommitRef.current = onCommit;

  const queueCommit = useMemo(
    () =>
      debounce((nextValue: string) => {
        if (nextValue === lastCommittedRef.current) return;
        lastCommittedRef.current = nextValue;
        onCommitRef.current(nextValue);
      }, NOTE_COMMIT_DEBOUNCE_MS),
    [],
  );

  return (
    <Textarea
      mt="sm"
      label="Notatka pomocnicza"
      minRows={2}
      autosize
      defaultValue={initialValue}
      onChange={(event) => {
        queueCommit(event.currentTarget.value);
      }}
    />
  );
}
