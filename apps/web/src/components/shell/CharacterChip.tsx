/**
 * Why: the active character, always visible (desktop top bar; the drawer on tablets/phones). The whole chip
 * is one control: a menu dropping straight below it (home, sheet, export, Google account). Off the sheet the
 * chip body jumps to the sheet instead; the chevron always opens the menu.
 * Other cloud characters (if any) are listed in the menu for one-click switching; none → no section.
 * A Google badge on the avatar marks a character that is saved in the signed-in user's cloud.
 * Use in: AppTopBar (bar + drawer) only.
 * Keep out: handbook imports (initial bundle) and the full character list (that is the `/` page).
 */
import { analytics } from "@/analytics";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import { downloadCharacterJson } from "@/components/characters/characterFile";
import { SHEET_PATHS } from "@/components/shell/sheetPaths";
import { isFirebaseConfigured } from "@/lib/firebase";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  loadCharacter,
  nameToSlug,
  useFirestoreCharacterListStore,
} from "@/store/firestoreCharacterRepository";
import { setFirestoreLoadInProgress } from "@/store/persistence/characterSync";
import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/useAuthStore";
import { Avatar, Loader, Menu } from "@mantine/core";
import {
  ChevronDown,
  Download,
  House,
  LogIn,
  LogOut,
  ScrollText,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import classes from "./AppTopBar.module.css";

function GoogleIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"
      />
    </svg>
  );
}

export function CharacterChip({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const name = useCharacterStore((state) => state.character.name);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const classId = useCharacterStore((state) => state.character.classId);
  const imageUrl = useCharacterStore(
    (state) => state.character.characterImageUrl,
  );
  const exportJSON = useCharacterStore((state) => state.exportJSON);
  const saveStatus = useUiStore((state) => state.saveStatus);
  const user = useAuthStore((state) => state.user);
  const signIn = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const cloudChars = useFirestoreCharacterListStore(
    (state) => state.characters,
  );
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const currentSlug = nameToSlug(name || "unnamed");
  const inCloud =
    Boolean(user) && cloudChars.some((meta) => meta.slug === currentSlug);
  const otherChars = user
    ? cloudChars.filter((meta) => !isCreated || meta.slug !== currentSlug)
    : [];

  const switchTo = async (meta: CharacterMeta) => {
    if (!user || loadingSlug) return;
    setLoadingSlug(meta.slug);
    setFirestoreLoadInProgress(true);
    try {
      const raw = await loadCharacter(user.uid, meta.slug);
      if (!raw || !importJSON(JSON.stringify(raw)).success) return;
      analytics.track("character_loaded", { source: "cloud" });
      go("/info");
    } catch {
      // Network failure: stay on the current character; the `/` page shows detailed errors.
    } finally {
      setFirestoreLoadInProgress(false);
      setLoadingSlug(null);
    }
  };

  const onSheet = isCreated && SHEET_PATHS.includes(location.pathname);
  const go = (path: string) => {
    setMenuOpen(false);
    onNavigate?.();
    navigate(path);
  };

  const displayName = isCreated ? name || "Nowy Bohater" : "";
  const subtitle = isCreated ? characterSubtitle(raceId, classId) : "";
  const inWizard = location.pathname === "/create";

  const body = isCreated ? (
    <>
      <span className={classes.chipAvatarWrap}>
        <Avatar
          src={imageUrl || undefined}
          size={34}
          radius="md"
          color="orange"
        >
          {(displayName.trim().charAt(0) || "?").toUpperCase()}
        </Avatar>
        {saveStatus === "saving" ? (
          <span className={classes.saveDot} aria-label="Zapisywanie…" />
        ) : inCloud ? (
          <span
            className={classes.cloudBadge}
            title="Zapisana w chmurze Google"
          >
            <GoogleIcon size={10} />
          </span>
        ) : null}
      </span>
      <span className={classes.chipText}>
        <span className={classes.chipName}>{displayName}</span>
        {subtitle ? <span className={classes.chipSub}>{subtitle}</span> : null}
      </span>
    </>
  ) : (
    <>
      <span className={classes.chipAvatarEmpty}>
        <UserRound size={16} />
      </span>
      <span className={classes.chipText}>
        <span className={classes.chipName}>
          {inWizard ? "Tworzenie postaci" : "Brak postaci"}
        </span>
        <span className={classes.chipSub}>
          {inWizard ? "Wróć do listy postaci" : "Wybierz lub stwórz"}
        </span>
      </span>
    </>
  );

  return (
    <Menu
      opened={menuOpen}
      onChange={setMenuOpen}
      position="bottom-start"
      width="target"
      offset={6}
      shadow="md"
      radius="md"
    >
      <Menu.Target>
        <div
          className={[classes.chip, isCreated ? "" : classes.chipEmpty].join(
            " ",
          )}
        >
          {isCreated && !onSheet ? (
            <Link
              to="/info"
              className={classes.chipMain}
              title="Otwórz kartę postaci"
              onClick={(event) => {
                event.stopPropagation();
                onNavigate?.();
              }}
            >
              {body}
            </Link>
          ) : (
            <button
              type="button"
              className={classes.chipMain}
              aria-label="Menu postaci"
            >
              {body}
            </button>
          )}
          <span className={classes.chipMenuBtn} aria-hidden>
            <ChevronDown
              size={16}
              className={menuOpen ? classes.chevronOpen : undefined}
            />
          </span>
        </div>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item leftSection={<House size={14} />} onClick={() => go("/")}>
          Strona główna i postacie
        </Menu.Item>
        {isCreated && !onSheet ? (
          <Menu.Item
            leftSection={<ScrollText size={14} />}
            onClick={() => go("/info")}
          >
            Karta postaci
          </Menu.Item>
        ) : null}
        {isCreated ? (
          <Menu.Item
            leftSection={<Download size={14} />}
            onClick={() => {
              analytics.track("character_exported");
              downloadCharacterJson(exportJSON(), name);
            }}
          >
            Eksportuj do JSON
          </Menu.Item>
        ) : null}
        {otherChars.length > 0 ? (
          <>
            <Menu.Divider />
            <Menu.Label>Zmień postać</Menu.Label>
            {otherChars.map((meta) => (
              <Menu.Item
                key={meta.slug}
                closeMenuOnClick={false}
                classNames={{ itemLabel: classes.menuCharLabel }}
                title={meta.name}
                disabled={loadingSlug !== null}
                leftSection={
                  loadingSlug === meta.slug ? (
                    <Loader size={14} />
                  ) : (
                    <Avatar
                      src={meta.characterImageUrl || undefined}
                      size={22}
                      radius="sm"
                      color="orange"
                    >
                      {(meta.name.trim().charAt(0) || "?").toUpperCase()}
                    </Avatar>
                  )
                }
                onClick={() => void switchTo(meta)}
              >
                <span className={classes.menuCharName}>
                  {meta.name || "Nowy Bohater"}
                </span>
                <span className={classes.menuCharSub}>
                  {characterSubtitle(meta.raceId, meta.classId)}
                </span>
              </Menu.Item>
            ))}
          </>
        ) : null}
        {isFirebaseConfigured ? (
          <>
            <Menu.Divider />
            {user ? (
              <>
                <Menu.Label className={classes.menuAccount}>
                  <GoogleIcon size={12} />
                  <span>{user.email ?? user.displayName}</span>
                </Menu.Label>
                <Menu.Item
                  color="red"
                  leftSection={<LogOut size={14} />}
                  onClick={signOut}
                >
                  Wyloguj się
                </Menu.Item>
              </>
            ) : (
              <Menu.Item leftSection={<LogIn size={14} />} onClick={signIn}>
                Zaloguj przez Google
              </Menu.Item>
            )}
          </>
        ) : null}
      </Menu.Dropdown>
    </Menu>
  );
}
