import { Textarea } from "@mantine/core";
import { useCallback, useEffect, useRef } from "react";

interface AbilityNoteProps {
  initialValue?: string;
  onCommit: (value: string) => void;
}

export function AbilityNote({ initialValue = "", onCommit }: AbilityNoteProps) {
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const lastCommittedRef = useRef(initialValue);

  const commitIfChanged = useCallback(() => {
    const nextValue = textAreaRef.current?.value ?? "";
    if (nextValue === lastCommittedRef.current) return;
    lastCommittedRef.current = nextValue;
    onCommit(nextValue);
  }, [onCommit]);

  useEffect(() => {
    lastCommittedRef.current = initialValue;
    if (!textAreaRef.current) return;
    if (textAreaRef.current.value !== initialValue) {
      textAreaRef.current.value = initialValue;
    }
  }, [initialValue]);

  useEffect(() => {
    return () => {
      commitIfChanged();
    };
  }, [commitIfChanged]);

  return (
    <Textarea
      ref={textAreaRef}
      mt="sm"
      label="Notatka pomocnicza"
      minRows={2}
      autosize
      defaultValue={initialValue}
      onBlur={commitIfChanged}
    />
  );
}
