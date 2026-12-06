/**
 * Why: tell the player a new app version is out and reload on their OK, after pending cloud edits are saved.
 * Not a modal: it must not interrupt play. "Później" hides it until the next load or an even newer version.
 * Use in: App frame only.
 * Keep out: version detection (lib/appVersion) and saving (persistence/characterSync).
 */
import { useNewAppVersion } from "@/lib/appVersion";
import { flushCloudSaves } from "@/store/persistence/characterSync";
import { Button, Card, Group, Stack, Text } from "@/ui";
import { useState } from "react";
import { useLocation } from "react-router";
import classes from "./UpdateBanner.module.css";

export type UpdateBannerViewProps = {
  status: "ready" | "saving" | "saveFailed";
  /** The creation wizard is open; it keeps its choices only in memory. */
  losesWizard?: boolean;
  onReload: () => void;
  onDismiss: () => void;
};

export function UpdateBannerView({
  status,
  losesWizard,
  onReload,
  onDismiss,
}: UpdateBannerViewProps) {
  return (
    <output className={classes.banner}>
      <Card surface="float">
        <Stack gap="sm">
          <div>
            <Text weight="bold">Jest nowa wersja aplikacji</Text>
            <Text size="sm" color="secondary">
              {status === "saveFailed"
                ? "Nie udało się zapisać ostatnich zmian w chmurze. Po odświeżeniu możesz je stracić."
                : losesWizard
                  ? "Odświeżenie strony wyczyści kreator. Możesz najpierw dokończyć tworzenie postaci."
                  : "Odśwież stronę, aby z niej skorzystać."}
            </Text>
          </div>
          <Group gap="xs" justify="flex-end">
            <Button
              variant="subtle"
              tone="neutral"
              disabled={status === "saving"}
              onClick={onDismiss}
            >
              Później
            </Button>
            <Button disabled={status === "saving"} onClick={onReload}>
              {status === "saving"
                ? "Zapisywanie…"
                : status === "saveFailed"
                  ? "Odśwież mimo to"
                  : "OK, odśwież"}
            </Button>
          </Group>
        </Stack>
      </Card>
    </output>
  );
}

export function UpdateBanner() {
  const version = useNewAppVersion();
  const [dismissed, setDismissed] = useState<string | null>(null);
  const [status, setStatus] =
    useState<UpdateBannerViewProps["status"]>("ready");
  const { pathname } = useLocation();

  if (!version || version === dismissed) return null;

  const reload = async () => {
    if (status !== "saveFailed") {
      setStatus("saving");
      if (!(await flushCloudSaves())) {
        setStatus("saveFailed");
        return;
      }
    }
    window.location.reload();
  };

  return (
    <UpdateBannerView
      status={status}
      losesWizard={pathname === "/create"}
      onReload={reload}
      onDismiss={() => {
        setDismissed(version);
        setStatus("ready");
      }}
    />
  );
}
