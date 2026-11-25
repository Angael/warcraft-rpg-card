/**
 * Why: the hub at `/`: half character (continue / switch / create / import), half reference (quick find,
 * handbook sections, recently opened entries). Returning players reach their sheet
 * with one click on "Otwórz kartę postaci".
 * Use in: App route `/`.
 * Keep out: handbook data imports (the hub must stay in the light initial bundle; search loads on demand).
 */
import { CharacterSelectTile } from "@/components/CharacterSelectTile";
import { UiTile } from "@/components/UiTile";
import { WizardImportPanel } from "@/components/creation/WizardImportPanel";
import { useResetCharacter } from "@/components/shell/ResetCharacterModal";
import { useCharacterStore } from "@/store/characterStore";
import {
  BROWSE_KINDS,
  KIND_LABELS,
  entryHref,
  kindHref,
} from "@/wiki/lib/kinds";
import {
  prefetchQuickFind,
  useQuickFindStore,
} from "@/wiki/lib/quickFindStore";
import { readRecentEntries } from "@/wiki/lib/recentEntries";
import { Button, Kbd, Text, TextInput, Title } from "@mantine/core";
import {
  ArrowRight,
  BookOpen,
  Search,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import classes from "./HomePage.module.css";

function CharacterColumn() {
  const navigate = useNavigate();
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const name = useCharacterStore((state) => state.character.name);
  const [importError, setImportError] = useState<string | null>(null);
  const { requestReset, modal } = useResetCharacter(() => navigate("/create"));

  if (!isCreated) {
    return (
      <>
        <UiTile
          title="Twoja postać"
          titleIcon={<UserRound size={18} />}
          description="Nie masz jeszcze aktywnej postaci."
          collapsible={false}
        >
          <Button
            component={Link}
            to="/create"
            size="md"
            fullWidth
            leftSection={<Sparkles size={16} />}
          >
            Stwórz postać
          </Button>
        </UiTile>
        <WizardImportPanel
          onComplete={() => navigate("/info")}
          importError={importError}
          onImportError={setImportError}
        />
      </>
    );
  }

  return (
    <UiTile
      title="Twoja postać"
      titleIcon={<UserRound size={18} />}
      collapsible={false}
    >
      <div className={classes.characterStack}>
        <Button
          component={Link}
          to="/info"
          size="md"
          fullWidth
          rightSection={<ArrowRight size={16} />}
          styles={{ label: { minWidth: 0 } }}
          title={name ? `Otwórz kartę postaci: ${name}` : undefined}
        >
          <span className={classes.openSheetLabel}>
            Otwórz kartę postaci{name ? `: ${name}` : ""}
          </span>
        </Button>
        <CharacterSelectTile
          onOpenReset={requestReset}
          onImportError={setImportError}
        />
        {importError ? (
          <Text c="red" size="sm">
            {importError}
          </Text>
        ) : null}
      </div>
      {modal}
    </UiTile>
  );
}

function WikiSearchInput() {
  const open = useQuickFindStore((state) => state.open);
  return (
    <TextInput
      size="lg"
      radius="md"
      value=""
      placeholder="Szukaj zdolności, zasad, ras, tabel…"
      aria-label="Szukaj w podręczniku"
      leftSection={<Search size={18} />}
      rightSection={
        <span className={classes.kbd}>
          <Kbd size="xs">Ctrl</Kbd>
          <Kbd size="xs">K</Kbd>
        </span>
      }
      rightSectionWidth={86}
      classNames={{ input: classes.searchInput }}
      onFocus={prefetchQuickFind}
      onClick={() => open()}
      onChange={(event) => open(event.currentTarget.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") open();
      }}
    />
  );
}

function WikiColumn() {
  const recent = useMemo(() => readRecentEntries().slice(0, 6), []);
  return (
    <UiTile
      title="Podręcznik"
      titleIcon={<BookOpen size={18} />}
      description="Cały podręcznik Warcraft RPG 10.1 — zasady, klasy, zdolności, tabele."
      collapsible={false}
      rightSection={
        <Button component={Link} to="/wiki" variant="subtle" size="compact-sm">
          Wszystkie działy
        </Button>
      }
    >
      <WikiSearchInput />
      <div className={classes.kindGrid}>
        {BROWSE_KINDS.map((kind) => (
          <Link key={kind} to={kindHref(kind)} className={classes.kindTile}>
            {KIND_LABELS[kind]}
          </Link>
        ))}
      </div>
      {recent.length ? (
        <div className={classes.recent}>
          <div className={classes.sectionLabel}>Ostatnio otwierane</div>
          <div className={classes.recentList}>
            {recent.map((r) => (
              <Link key={r.id} to={entryHref(r.id)} className={classes.chip}>
                {r.name}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </UiTile>
  );
}

export function HomePage() {
  return (
    <div className={classes.page}>
      <header className={classes.header}>
        <div className={classes.overline}>Warcraft RPG 10.1</div>
        <Title order={1}>Karta postaci i podręcznik</Title>
      </header>
      <div className={classes.columns}>
        <section className={classes.column} aria-label="Postać">
          <CharacterColumn />
        </section>
        <section className={classes.column} aria-label="Podręcznik">
          <WikiColumn />
        </section>
      </div>
    </div>
  );
}
