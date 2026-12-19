/**
 * Global portrait menu for switching characters, exporting saves, opening the handbook and managing sign-in.
 * A Google badge shows the sign-in state: full colour when signed in, greyed and struck through when signed out.
 * Use in: AppTopBar only.
 * Keep out: handbook imports (initial bundle) and the full character list (that is the `/` page).
 */
import { analytics } from "@/analytics";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import {
  downloadCharacterJson,
  downloadJson,
} from "@/components/characters/characterFile";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  loadCharacter,
  nameToSlug,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import { useAuthStore } from "@/store/useAuthStore";
import {
  Avatar,
  Menu,
  MenuDivider,
  MenuItem,
  MenuItemMore,
  MenuLabel,
  MenuRow,
  MenuSub,
  PlainButton,
  Spinner,
} from "@/ui";
import { BookOpen, Download, LogOut, Plus, UserRound } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useNavigate } from "react-router";
import classes from "./AppMenu.module.css";

function TwoLines({ title, sub }: { title: string; sub: string }) {
  return (
    <span className={classes.lines}>
      <span>{title}</span>
      <span className={classes.sub}>{sub}</span>
    </span>
  );
}

/** A character's row with its "⋯", and the export it opens. */
function CharacterRow({
  name,
  expanded,
  onToggle,
  onExport,
  children,
}: {
  name: string;
  expanded: boolean;
  onToggle: () => void;
  onExport: () => void;
  /** The row's MenuItem. */
  children: ReactNode;
}) {
  return (
    <>
      <MenuRow>
        {children}
        <MenuItemMore
          label={`Więcej: ${name}`}
          expanded={expanded}
          onToggle={onToggle}
        />
      </MenuRow>
      {expanded ? (
        <MenuSub>
          <MenuItem leftSection={<Download size={16} />} onSelect={onExport}>
            Eksportuj do JSON
          </MenuItem>
        </MenuSub>
      ) : null}
    </>
  );
}

export function AppMenu() {
  const navigate = useNavigate();
  const [opened, setOpened] = useState(false);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  /** The character whose "⋯" is open: its slug, or "open" for the open one. */
  const [moreOf, setMoreOf] = useState<string | null>(null);
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const name = useCharacterStore((state) => state.character.name);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const classId = useCharacterStore((state) => state.character.classId);
  const imageUrl = useCharacterStore(
    (state) => state.character.characterImageUrl,
  );
  const exportJSON = useCharacterStore((state) => state.exportJSON);
  const { user, cloudEnabled, signInWithGoogle, signOut } = useAuthStore();
  const cloudCharacters = useCloudCharacterListStore(
    (state) => state.characters,
  );
  const currentSlug = nameToSlug(name || "unnamed");
  const others = user
    ? cloudCharacters.filter((meta) => !isCreated || meta.slug !== currentSlug)
    : [];
  const displayName = name || "Nowy Bohater";

  const toggleMore = (key: string) =>
    setMoreOf((current) => (current === key ? null : key));

  const exportCloud = async (meta: CharacterMeta) => {
    const envelope = await loadCharacter(meta.slug).catch(() => null);
    if (!envelope) return;
    analytics.track("character_exported");
    downloadJson(
      JSON.stringify(envelope, null, 2),
      `${meta.name || "character"}-character.json`,
    );
  };

  const switchTo = async (meta: CharacterMeta) => {
    if (!user || loadingSlug) return;
    setLoadingSlug(meta.slug);
    const result = await openCloudCharacter({
      userId: user.id,
      slug: meta.slug,
    });
    setLoadingSlug(null);
    // On failure stay on the current character; the `/` page shows detailed errors.
    if (result.status !== "opened") return;
    analytics.track("character_loaded", { source: "cloud" });
    setOpened(false);
    navigate("/info");
  };

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      placement="bottom-end"
      offset={12}
      width={280}
      trigger={
        <PlainButton
          className={classes.trigger}
          aria-label={isCreated ? "Menu postaci" : "Menu"}
        >
          {isCreated ? (
            <span className={classes.name}>{displayName}</span>
          ) : null}
          <span className={classes.portrait}>
            {isCreated ? (
              <Avatar name={displayName} src={imageUrl} size={34} />
            ) : user ? (
              <Avatar
                name={user.name ?? user.email}
                src={user.picture}
                size={34}
              />
            ) : (
              <span className={classes.nobody}>
                <UserRound size={18} />
              </span>
            )}
            {cloudEnabled ? (
              <span
                className={classes.badge}
                data-off={!user || undefined}
                role="img"
                aria-label={
                  user
                    ? "Zalogowano przez Google"
                    : "Nie zalogowano przez Google"
                }
              >
                <GoogleIcon size={9} />
              </span>
            ) : null}
          </span>
        </PlainButton>
      }
    >
      <MenuLabel>Postacie</MenuLabel>
      {isCreated ? (
        <CharacterRow
          name={displayName}
          expanded={moreOf === "open"}
          onToggle={() => toggleMore("open")}
          onExport={() => {
            analytics.track("character_exported");
            downloadCharacterJson(exportJSON(), name);
          }}
        >
          <MenuItem
            leftSection={<Avatar name={displayName} src={imageUrl} size={22} />}
            onSelect={() => navigate("/info")}
          >
            <TwoLines
              title={displayName}
              sub={characterSubtitle(raceId, classId)}
            />
          </MenuItem>
        </CharacterRow>
      ) : null}
      {others.map((meta) => (
        <CharacterRow
          key={meta.slug}
          name={meta.name || "Nowy Bohater"}
          expanded={moreOf === meta.slug}
          onToggle={() => toggleMore(meta.slug)}
          onExport={() => void exportCloud(meta)}
        >
          <MenuItem
            keepOpen
            disabled={loadingSlug !== null}
            leftSection={
              loadingSlug === meta.slug ? (
                <Spinner size={22} />
              ) : (
                <Avatar
                  name={meta.name}
                  src={meta.characterImageUrl}
                  size={22}
                />
              )
            }
            onSelect={() => void switchTo(meta)}
          >
            <TwoLines
              title={meta.name || "Nowy Bohater"}
              sub={characterSubtitle(meta.raceId, meta.classId)}
            />
          </MenuItem>
        </CharacterRow>
      ))}
      {isCreated ? null : (
        <MenuItem
          leftSection={<Plus size={16} />}
          onSelect={() => navigate("/create")}
        >
          Stwórz postać
        </MenuItem>
      )}

      <MenuDivider />
      <MenuItem
        leftSection={<BookOpen size={16} />}
        onSelect={() => navigate("/wiki")}
      >
        Podręcznik
      </MenuItem>
      {cloudEnabled ? (
        user ? (
          <MenuItem
            leftSection={<LogOut size={16} />}
            onSelect={() => void signOut()}
          >
            <TwoLines title="Wyloguj się" sub={user.email} />
          </MenuItem>
        ) : (
          <MenuItem
            leftSection={<GoogleIcon size={16} />}
            onSelect={() => void signInWithGoogle()}
          >
            Zaloguj przez Google
          </MenuItem>
        )
      ) : null}
    </Menu>
  );
}
