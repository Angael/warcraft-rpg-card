/**
 * Why: the admin's import of an export file. Lists the file's saves grouped by their original owner and lets the
 * admin pick which to import, into whose account (original owners or their own) and whether existing saves are
 * overwritten; then shows what happened to each.
 * Use in: AdminPage, after a picked file parsed (adminImport.parseCharactersExport).
 * Keep out: file reading and HTTP (the caller passes `onImport`).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import type { AdminImportResult } from "@/store/cloudCharacterRepository";
import {
  Button,
  Checkbox,
  FactStrip,
  Group,
  Readout,
  Segmented,
  Stack,
  Switch,
  Text,
} from "@/ui";
import { useMemo, useState } from "react";
import classes from "./AdminImportDialog.module.css";
import { IMPORT_STATUS_LABEL, type ImportEntry } from "./adminImport";

type Target = "owners" | "mine";

export type AdminImportDialogProps = {
  opened: boolean;
  onClose: () => void;
  fileName: string;
  entries: ImportEntry[];
  /** The signed-in admin, for importing into their own account. */
  adminId: string;
  /** `ownerId/slug` of saves already on the server. */
  existingKeys: ReadonlySet<string>;
  onImport: (
    items: { ownerId: string; slug: string; save: unknown }[],
    overwrite: boolean,
  ) => Promise<AdminImportResult[]>;
};

/** "1 postać", "3 postacie", "5 postaci". */
const characters = (n: number) => {
  const tens = n % 100;
  if (n === 1) return `${n} postać`;
  if (n % 10 >= 2 && n % 10 <= 4 && (tens < 12 || tens > 14))
    return `${n} postacie`;
  return `${n} postaci`;
};

const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("pl-PL") : null;

export function AdminImportDialog({
  opened,
  onClose,
  fileName,
  entries,
  adminId,
  existingKeys,
  onImport,
}: AdminImportDialogProps) {
  const [target, setTarget] = useState<Target>("owners");
  const [overwrite, setOverwrite] = useState(false);
  const [picked, setPicked] = useState<ReadonlySet<string>>(
    () => new Set(entries.map((e) => e.key)),
  );
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<AdminImportResult[] | null>(null);

  const groups = useMemo(() => {
    const byOwner = new Map<
      string,
      { owner: ImportEntry["owner"]; items: ImportEntry[] }
    >();
    for (const e of entries) {
      const g = byOwner.get(e.owner.id) ?? { owner: e.owner, items: [] };
      g.items.push(e);
      byOwner.set(e.owner.id, g);
    }
    return [...byOwner.values()];
  }, [entries]);

  const ownerOf = (e: ImportEntry) =>
    target === "mine" ? adminId : e.owner.id;
  const exists = (e: ImportEntry) =>
    existingKeys.has(`${ownerOf(e)}/${e.slug}`);

  const toggle = (keys: string[], on: boolean) =>
    setPicked((prev) => {
      const next = new Set(prev);
      for (const k of keys) {
        if (on) next.add(k);
        else next.delete(k);
      }
      return next;
    });

  const allKeys = entries.map((e) => e.key);
  const pickedCount = picked.size;
  const clashes = entries.filter((e) => picked.has(e.key) && exists(e)).length;

  const submit = async () => {
    setError(null);
    setIsImporting(true);
    try {
      const chosen = entries.filter((e) => picked.has(e.key));
      setResults(
        await onImport(
          chosen.map((e) => ({
            ownerId: ownerOf(e),
            slug: e.slug,
            save: e.save,
          })),
          overwrite,
        ),
      );
    } catch {
      setError("Import się nie udał. Sprawdź połączenie.");
    } finally {
      setIsImporting(false);
    }
  };

  if (results) {
    const imported = results.filter((r) => r.status === "imported").length;
    const failed = results.filter((r) => r.status !== "imported");
    const nameOf = (r: AdminImportResult) =>
      entries.find((e) => e.slug === r.slug && ownerOf(e) === r.ownerId)
        ?.name ?? r.slug;
    return (
      <ResponsiveDialog opened={opened} onClose={onClose} title="Wynik importu">
        <Stack gap="md">
          <FactStrip>
            <Readout label="Zaimportowano" value={imported} tone="success" />
            <Readout
              label="Pominięto"
              value={failed.length}
              tone={failed.length ? "warning" : "neutral"}
            />
          </FactStrip>
          {failed.length ? (
            <ul className={classes.results}>
              {failed.map((r) => (
                <li key={`${r.ownerId}/${r.slug}`}>
                  <Text as="span" weight="semibold">
                    {nameOf(r)}
                  </Text>{" "}
                  <Text as="span" color="muted" size="sm">
                    {IMPORT_STATUS_LABEL[r.status]}
                  </Text>
                </li>
              ))}
            </ul>
          ) : null}
          <Group justify="flex-end">
            <Button onClick={onClose}>Zamknij</Button>
          </Group>
        </Stack>
      </ResponsiveDialog>
    );
  }

  return (
    <ResponsiveDialog
      opened={opened}
      onClose={onClose}
      title="Import postaci"
      size="lg"
    >
      <Stack gap="md">
        <Text size="sm" color="secondary">
          Plik {fileName}: {characters(entries.length)}. Wybierz, które wgrać.
        </Text>
        <div className={classes.options}>
          <Segmented<Target>
            aria-label="Na czyje konto"
            value={target}
            onChange={setTarget}
            options={[
              { value: "owners", label: "Na konta właścicieli" },
              { value: "mine", label: "Na moje konto" },
            ]}
          />
          <Switch
            label="Nadpisz istniejące"
            checked={overwrite}
            onChange={(e) => setOverwrite(e.currentTarget.checked)}
          />
        </div>
        {target === "owners" ? (
          <Text size="xs" color="muted">
            Właściciele są dopasowani po id konta z pliku. Postać gracza,
            którego nie ma na tym serwerze, zostanie pominięta.
          </Text>
        ) : null}

        <Checkbox
          label="Wszystkie"
          checked={pickedCount === allKeys.length}
          indeterminate={pickedCount > 0 && pickedCount < allKeys.length}
          onChange={(e) => toggle(allKeys, e.currentTarget.checked)}
        />
        <div className={classes.list}>
          {groups.map(({ owner, items }) => {
            const keys = items.map((e) => e.key);
            const n = keys.filter((k) => picked.has(k)).length;
            return (
              <section key={owner.id} className={classes.group}>
                <Checkbox
                  className={classes.owner}
                  label={
                    <Text as="span" weight="semibold">
                      {owner.name || `Gracz #${owner.id}`}
                    </Text>
                  }
                  description={`id ${owner.id} · ${characters(items.length)}`}
                  checked={n === keys.length}
                  indeterminate={n > 0 && n < keys.length}
                  onChange={(e) => toggle(keys, e.currentTarget.checked)}
                />
                <div className={classes.items}>
                  {items.map((e) => {
                    const facts = [
                      formatDate(e.savedAt) &&
                        `zapisano ${formatDate(e.savedAt)}`,
                      exists(e) &&
                        (overwrite
                          ? "nadpisze istniejącą"
                          : "już jest, pominie"),
                    ].filter(Boolean);
                    return (
                      <Checkbox
                        key={e.key}
                        label={e.name}
                        description={facts.join(" · ") || undefined}
                        checked={picked.has(e.key)}
                        onChange={(ev) =>
                          toggle([e.key], ev.currentTarget.checked)
                        }
                      />
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {error ? (
          <Text color="danger" size="sm">
            {error}
          </Text>
        ) : null}
        <Group justify="space-between" gap="sm" className={classes.footer}>
          <Text size="xs" color="muted">
            {clashes
              ? overwrite
                ? `${clashes} nadpisze zapis na serwerze (poprzedni zostaje w historii).`
                : `${clashes} już jest na serwerze i zostanie pominięta.`
              : null}
          </Text>
          <Group gap="sm">
            <Button variant="subtle" onClick={onClose}>
              Anuluj
            </Button>
            <Button
              loading={isImporting}
              disabled={pickedCount === 0}
              onClick={() => void submit()}
            >
              Importuj ({pickedCount})
            </Button>
          </Group>
        </Group>
      </Stack>
    </ResponsiveDialog>
  );
}
