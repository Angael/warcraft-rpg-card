/** Browser-only consent and recovery for MCP. Credentials are shown once and never persisted by the SPA. */
import { useAuthStore } from "@/store/useAuthStore";
import {
  Button,
  Card,
  Checkbox,
  Group,
  Segmented,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
} from "@/ui";
import { Copy, History, Plug } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import s from "./IntegrationsPage.module.css";

const labels = {
  read: "Odczyt postaci w chmurze",
  texts: "Prywatne notatki i historie postaci",
  party: "Skład drużyny i sojusznicy",
  notes: "Notatki udostępnione graczom przez MG",
  create: "Tworzenie postaci i kopii",
  edit: "Edycja odblokowanych postaci",
};
type Scope = keyof typeof labels;
const modes = [
  { value: "private", label: "Prywatna" },
  { value: "read", label: "Odczyt" },
  { value: "write", label: "Edycja" },
];
type Settings = {
  url: string;
  client: { name: string; redirect: string } | null;
  connections: {
    name: string;
    id: number;
    scopes: Scope[];
    expires: number;
    last_used: number | null;
  }[];
  characters: {
    name: string;
    slug: string;
    mode: string;
    revision: string;
    versions: { id: string; date: number }[];
  }[];
};
const date = (n: number) => new Date(n).toLocaleString("pl-PL");
const endpoint = "/api/mcp/settings";
async function settings(search: string): Promise<Settings> {
  const res = await fetch(endpoint + search);
  if (!res.ok) throw Error();
  return res.json();
}
export function IntegrationsPage() {
  const { user, signInWithGoogle, isAuthLoading } = useAuthStore();
  const { search } = useLocation();
  const [data, setData] = useState<Settings>();
  const [error, setError] = useState(false);
  useEffect(() => {
    let live = true;
    setData(undefined);
    if (user)
      settings(search)
        .then((d) => {
          if (live) setData(d);
        })
        .catch(() => {
          if (live) setError(true);
        });
    return () => {
      live = false;
    };
  }, [user, search]);
  if (!isAuthLoading && !user)
    return (
      <SignedOut isConnecting={Boolean(search)} onSignIn={signInWithGoogle} />
    );
  if (!data)
    return (
      <Text>{error ? "Nie udało się pobrać ustawień." : "Wczytywanie…"}</Text>
    );
  return (
    <Integrations key={search} data={data} search={search} onChange={setData} />
  );
}

export function SignedOut({
  isConnecting,
  onSignIn,
}: { isConnecting: boolean; onSignIn: () => void }) {
  return (
    <main className={s.page}>
      <Stack gap="md">
        <Title>{isConnecting ? "Połącz aplikację" : "Integracje MCP"}</Title>
        <Text>
          {isConnecting
            ? "Aplikacja prosi o dostęp do Twoich postaci. Zaloguj się, by zobaczyć, kto o niego prosi, i wybrać uprawnienia. Samo logowanie niczego nie udostępnia."
            : "Zaloguj się, by połączyć agenta AI ze swoimi postaciami i zarządzać jego dostępem."}
        </Text>
        <Group>
          <Button onClick={onSignIn}>Zaloguj przez Google</Button>
        </Group>
      </Stack>
    </main>
  );
}

export function Integrations({
  data,
  search,
  onChange,
}: { data: Settings; search: string; onChange: (data: Settings) => void }) {
  const [scopes, setScopes] = useState<Scope[]>(["read"]);
  const [name, setName] = useState("");
  const [manual, setManual] = useState(false);
  const [token, setToken] = useState("");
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
      const result = await r.json();
      if (result.redirect) {
        location.assign(result.redirect);
        return;
      }
      if ("type" in body && body.type === "restore") {
        location.reload();
        return;
      }
      setToken(result.token ?? "");
      setManual(false);
      onChange(await settings(search));
    } catch {
      setMessage(
        "Nie udało się zapisać zmiany. Odśwież stronę i sprawdź stan postaci.",
      );
    } finally {
      setBusy(false);
    }
  }
  const copy = (value: string) =>
    navigator.clipboard.writeText(value).then(
      () => setMessage("Skopiowano do schowka."),
      () => setMessage("Zaznacz tekst i skopiuj go ręcznie."),
    );
  const permissions = (
    <Stack gap="sm">
      <Title order={3}>Uprawnienia połączenia</Title>
      <Text size="sm" color="secondary">
        Każde połączenie ma dostęp do podręcznika i wiki przez 30 dni. Prywatne
        postacie pozostają ukryte.
      </Text>
      {(Object.keys(labels) as Scope[]).map((key) => (
        <Checkbox
          key={key}
          label={labels[key]}
          checked={scopes.includes(key)}
          disabled={key !== "read" && !scopes.includes("read")}
          onChange={(e) =>
            setScopes(
              e.target.checked
                ? [...scopes, key]
                : key === "read"
                  ? []
                  : scopes.filter((k) => k !== key),
            )
          }
        />
      ))}
      {scopes.includes("edit") && (
        <Text size="sm">
          Edycja obejmuje wszystkie odblokowane postacie. Nowe postacie
          utworzone przez to połączenie będą odblokowane dla połączeń z prawem
          edycji.
        </Text>
      )}
    </Stack>
  );
  return (
    <main className={s.page}>
      <Stack gap="md">
        <Title>{search ? "Połącz aplikację" : "Integracje MCP"}</Title>
        {message && <output>{message}</output>}
        {search ? (
          data.client ? (
            <Card>
              <Stack gap="md">
                <Title order={2}>{data.client.name}</Title>
                <Text>
                  Sprawdź adres odbiorcy. Nazwę podaje aplikacja. Zezwól tylko
                  na połączenie rozpoczęte przez Ciebie.
                </Text>
                <Text weight="semibold">{data.client.redirect}</Text>
                {permissions}
                <Group>
                  <Button
                    loading={busy}
                    onClick={() =>
                      send({
                        type: "authorize",
                        request: Object.fromEntries(
                          new URLSearchParams(search),
                        ),
                        scopes,
                      })
                    }
                  >
                    Zezwól
                  </Button>
                  <Button
                    variant="light"
                    onClick={() => location.assign("/integracje")}
                  >
                    Anuluj
                  </Button>
                </Group>
              </Stack>
            </Card>
          ) : (
            <Text>
              Nieprawidłowa prośba o dostęp. Rozpocznij połączenie ponownie.
            </Text>
          )
        ) : (
          <>
            <Card>
              <Stack gap="sm">
                <Title order={2}>Połącz agenta</Title>
                <Text color="secondary">
                  Dodaj zdalny serwer MCP w aplikacji agenta. Wklej adres i
                  zatwierdź dostęp w przeglądarce.
                </Text>
                <Group gap="sm">
                  <TextInput
                    className={s.grow}
                    aria-label="Adres serwera"
                    readOnly
                    value={data.url}
                  />
                  <Button
                    leftSection={<Copy size={16} />}
                    onClick={() => copy(data.url)}
                  >
                    Kopiuj adres
                  </Button>
                </Group>
                <Group>
                  <Button
                    variant="subtle"
                    onClick={() => {
                      setManual(!manual);
                      setToken("");
                    }}
                  >
                    {manual ? "Anuluj" : "Utwórz token dla aplikacji bez OAuth"}
                  </Button>
                </Group>
                {manual && (
                  <>
                    <TextInput
                      label="Nazwa połączenia"
                      value={name}
                      maxLength={80}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {permissions}
                    <Button
                      disabled={!name.trim()}
                      loading={busy}
                      onClick={() => send({ type: "token", name, scopes })}
                    >
                      Utwórz token
                    </Button>
                  </>
                )}
                {token && (
                  <>
                    <Text>
                      Skopiuj token teraz. Wyświetlamy go tylko raz. Użyj w
                      nagłówku Authorization po słowie Bearer.
                    </Text>
                    <TextInput aria-label="Token" value={token} readOnly />
                    <Button onClick={() => copy(token)}>Kopiuj token</Button>
                  </>
                )}
              </Stack>
            </Card>
            <Card>
              <Stack gap="sm">
                <Title order={2}>Dostęp do postaci</Title>
                <Text size="sm" color="secondary">
                  Domyślnie agent może tylko czytać kartę. Wybierz „Prywatna”,
                  by ukryć ją przed wszystkimi połączeniami.
                </Text>
                {!data.characters.length && (
                  <Text>Brak postaci w chmurze.</Text>
                )}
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
                              label: date(v.date),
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
            <Card>
              <Stack gap="sm">
                <Group>
                  <Plug size={20} />
                  <Title order={2}>Połączone aplikacje</Title>
                </Group>
                {!data.connections.length && (
                  <Text color="secondary">
                    Nie masz jeszcze aktywnych połączeń.
                  </Text>
                )}
                {data.connections.map((c) => (
                  <Stack className={s.row} key={c.id} gap="xs">
                    <Group justify="space-between">
                      <Text weight="semibold">{c.name}</Text>
                      <Button
                        variant="light"
                        tone="danger"
                        disabled={busy}
                        onClick={() => send({ type: "revoke", id: c.id })}
                      >
                        Odłącz
                      </Button>
                    </Group>
                    <Text size="sm">
                      {[
                        "Podręcznik i wiki",
                        ...c.scopes.map((k) => labels[k]),
                      ].join(" · ")}
                    </Text>
                    <Text size="sm" color="secondary">
                      Wygasa {date(c.expires)}
                      {c.last_used
                        ? ` · Ostatni dostęp ${date(c.last_used)}`
                        : ""}
                    </Text>
                  </Stack>
                ))}
              </Stack>
            </Card>
          </>
        )}
      </Stack>
    </main>
  );
}
