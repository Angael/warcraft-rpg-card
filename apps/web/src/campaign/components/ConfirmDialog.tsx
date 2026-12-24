/** "Are you sure" for campaign actions that cannot be undone. The caller does the work in `onConfirm`. */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Group, Stack, Text } from "@/ui";
import type { ReactNode } from "react";

export function ConfirmDialog({
  title,
  confirm,
  onConfirm,
  onClose,
  children,
}: {
  title: string;
  /** Label of the confirming button. */
  confirm: string;
  onConfirm: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <ResponsiveDialog opened onClose={onClose} size="sm" title={title}>
      <Stack gap="md">
        <Text>{children}</Text>
        <Group justify="flex-end" gap="sm">
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button
            tone="danger"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirm}
          </Button>
        </Group>
      </Stack>
    </ResponsiveDialog>
  );
}
