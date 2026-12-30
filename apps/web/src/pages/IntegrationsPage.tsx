/** Owners manage MCP edits and recover previous saves for their own characters. */
import { useAuthStore } from "@/store/useAuthStore";
import {
  Button,
  Card,
  Group,
  Segmented,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
} from "@/ui";
import { History } from "lucide-react";
import { useEffect, useState } from "react";

import { type AdminEdit, AdminEditLog } from "./AdminEditLog";
import s from "./IntegrationsPage.module.css";

const modes = [
  { value: "read", label: "Odczyt" },
  { value: "write", label: "Edycja" },
];
type Settings = {
  url: string;
  ownerId: number;
  characters: {
    name: string;
    slug: string;
    mode: string;
    revision: string;
    versions: { id: string; date: number }[];
    adminEdits: AdminEdit[];
  }[];
};
const date = (n: number) => new Date(n).toLocaleString("pl-PL");
const endpoint = "/api/mcp/settings";
async function settings(): Promise<Settings> {
  const res = await fetch(endpoint);
  if (!res.ok) throw Error();
  return res.json();
}
export function IntegrationsPage() {
  const { user, signInWithGoogle, isAuthLoading } = useAuthStore();
  const [data, setData] = useState<Settings>();
  const [error, setError] = useState(false);
  useEffect(() => {
    let live = true;
    setData(undefined);
    if (user?.mcpEnabled)
      settings()
        .then((d) => {
          if (live) setData(d);
        })
        .catch(() => {
          if (live) setError(true);
        });
    return () => {
      live = false;
    };
  }, [user]);
  if (!isAuthLoading && !user)
    return <Button onClick={signInWithGoogle}>Zaloguj przez Google</Button>;
  if (user && !user.mcpEnabled)
    return <Text>MCP jest wyłączone dla tego konta.</Text>;
  if (!data)
    return (
      <Text>{error ? "Nie udało się pobrać ustawień." : "Wczytywanie…"}</Text>
    );
  return <Integrations data={data} onChange={setData} />;
}

export function Integrations({
  data,
  onChange,
}: { data: Settings; onChange: (data: Settings) => void }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState("");
  const [version, setVersion] = useState("");
  async function send(body: object) {
    setBusy(true);
    setMessage("");
    try {
      const r = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!r.ok) throw Error();
      if ("type" in body && body.type === "restore") {
        location.reload();
        return;
      }
      onChange(await settings());
    } catch {
      setMessage(
        "Nie udało się zapisać zmiany. Odśwież stronę i sprawdź stan postaci.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className={s.page}>
      <Stack gap="md">
        <Title>Integracje MCP</Title>
        <Card>
          <Stack gap="sm">
            <Title order={2}>Serwer MCP</Title>
            <TextInput readOnly label="Adres dla agenta" value={data.url} />
            <Text size="sm">
              Numer Twojego konta do tworzenia postaci przez MCP: {data.ownerId}
              . Agent z kluczem serwera może czytać postacie wszystkich graczy,
              w tym ich notatki i historie.
            </Text>
          </Stack>
        </Card>
        {message && <output>{message}</output>}
        <Card>
          <Stack gap="sm">
            <Title order={2}>Dostęp do postaci</Title>
            <Text size="sm" color="secondary">
              Twoje postacie są domyślnie tylko do odczytu. Agent może edytować
              utworzone przez siebie karty i kopie. Wybierz „Odczyt”, żeby
              zablokować edycję. Administrator może wyjątkowo zmienić także
              postać tylko do odczytu. Zobaczysz wtedy przy niej, co i dlaczego
              zmienił.
            </Text>
            {!data.characters.length && <Text>Brak postaci w chmurze.</Text>}
            {data.characters.map((c) => (
              <Stack key={c.slug} className={s.row} gap="sm">
                <Group justify="space-between" gap="xs">
                  <Text weight="semibold">{c.name}</Text>
                  <Segmented
                    aria-label={`Dostęp do ${c.name}`}
                    size="sm"
                    options={modes}
                    value={c.mode}
                    onChange={(mode) =>
                      !busy && send({ type: "policy", slug: c.slug, mode })
                    }
                  />
                </Group>
                <AdminEditLog edits={c.adminEdits} />
                {c.versions.length > 0 && (
                  <Group>
                    <Button
                      variant="subtle"
                      leftSection={<History size={15} />}
                      onClick={() => {
                        setHistory(history === c.slug ? "" : c.slug);
                        setVersion("");
                      }}
                    >
                      Historia zapisów
                    </Button>
                  </Group>
                )}
                {history === c.slug && (
                  <>
                    <Select
                      label="Przywróć stan sprzed zmiany"
                      value={version}
                      options={[
                        { value: "", label: "Wybierz datę" },
                        ...c.versions.map((v) => ({
                          value: v.id,
                          label: c.adminEdits.some(({ at }) => at === v.date)
                            ? `${date(v.date)}, przed zmianą administratora`
                            : date(v.date),
                        })),
                      ]}
                      onChange={setVersion}
                    />
                    <Text size="sm">
                      Zastąpisz aktualny zapis w chmurze. Zamknij pozostałe
                      karty z tą postacią przed przywróceniem.
                    </Text>
                    <Button
                      tone="danger"
                      loading={busy}
                      disabled={!version}
                      onClick={() =>
                        send({
                          type: "restore",
                          slug: c.slug,
                          revision: c.revision,
                          version,
                        })
                      }
                    >
                      Przywróć wybraną wersję
                    </Button>
                  </>
                )}
              </Stack>
            ))}
          </Stack>
        </Card>
      </Stack>
    </main>
  );
}
