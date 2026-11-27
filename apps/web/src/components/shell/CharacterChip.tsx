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
/**
 * Why: the active character control in the top bar. One behaviour per breakpoint, never a mix:
 * - desktop: `CharacterSwitcher`, a flat bar item (avatar + name + chevron) that always opens a dropdown;
 * - tablets/phones: `CharacterAvatarButton` in the bar opens the app drawer, whose top is `CharacterDrawerPanel`
 *   (same actions as the dropdown, as a list) with the sheet sidebar portaled under it.
 * Both render the same actions from `useCharacterMenu` (sheet, export, switch to another cloud character,
 * Google account). Home (`/`) is NOT in here: it is a link of its own in the bar.
 * A Google badge on the avatar marks a character that is saved in the signed-in user's cloud.
 * Use in: AppTopBar only.
 * Keep out: handbook imports (initial bundle) and the full character list (that is the `/` page).
 */
import { PlainButton } from "@/ui";
import { Avatar, Loader, Menu } from "@mantine/core";
import {
  ChevronDown,
  Download,
  LogIn,
  LogOut,
  Plus,
  ScrollText,
  UserRound,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { useLocation, useNavigate } from "react-router";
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

type MenuAction = {
  key: string;
  label: string;
  icon: ReactNode;
  onSelect: () => void;
  danger?: boolean;
};

/** Everything both the dropdown and the drawer list need; `onNavigate` closes the host (drawer). */
function useCharacterMenu(onNavigate?: () => void) {
  const location = useLocation();
  const navigate = useNavigate();
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const name = useCharacterStore((state) => state.character.name);
  const raceId = useCharacterStore((state) => state.character.raceId);
  const classId = useCharacterStore((state) => state.character.classId);
  const imageUrl = useCharacterStore(
    (state) => state.character.characterImageUrl,
  );
  const exportJSON = useCharacterStore((state) => state.exportJSON);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const saveStatus = useUiStore((state) => state.saveStatus);
  const user = useAuthStore((state) => state.user);
  const signIn = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);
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
  const onSheet = isCreated && SHEET_PATHS.includes(location.pathname);
  const inWizard = location.pathname === "/create";

  const go = (path: string) => {
    onNavigate?.();
    navigate(path);
  };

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

  const actions: MenuAction[] = [];
  if (isCreated && !onSheet) {
    actions.push({
      key: "sheet",
      label: "Karta postaci",
      icon: <ScrollText size={15} />,
      onSelect: () => go("/info"),
    });
  }
  if (isCreated) {
    actions.push({
      key: "export",
      label: "Eksportuj do JSON",
      icon: <Download size={15} />,
      onSelect: () => {
        analytics.track("character_exported");
        downloadCharacterJson(exportJSON(), name);
      },
    });
  }
  if (!isCreated && !inWizard) {
    actions.push({
      key: "create",
      label: "Stwórz postać",
      icon: <Plus size={15} />,
      onSelect: () => go("/create"),
    });
  }

  const displayName = isCreated ? name || "Nowy Bohater" : "";
  return {
    isCreated,
    title: isCreated
      ? displayName
      : inWizard
        ? "Tworzenie postaci"
        : "Brak postaci",
    subtitle: isCreated
      ? characterSubtitle(raceId, classId)
      : inWizard
        ? "Kreator w toku"
        : "Wybierz lub stwórz",
    initial: (displayName.trim().charAt(0) || "?").toUpperCase(),
    imageUrl,
    saving: saveStatus === "saving",
    inCloud,
    actions,
    otherChars,
    loadingSlug,
    switchTo,
    user,
    signIn,
    signOut,
  };
}

type CharacterMenuModel = ReturnType<typeof useCharacterMenu>;

function CharacterAvatar({
  model,
  size,
}: {
  model: CharacterMenuModel;
  size: number;
}) {
  if (!model.isCreated) {
    return (
      <span
        className={classes.avatarEmpty}
        style={{ width: size, height: size }}
      >
        <UserRound size={Math.round(size * 0.5)} />
      </span>
    );
  }
  return (
    <span className={classes.avatarWrap}>
      <Avatar
        src={model.imageUrl || undefined}
        size={size}
        radius="md"
        color="orange"
      >
        {model.initial}
      </Avatar>
      {model.saving ? (
        <span className={classes.saveDot} aria-label="Zapisywanie…" />
      ) : model.inCloud ? (
        <span className={classes.cloudBadge} title="Zapisana w chmurze Google">
          <GoogleIcon size={10} />
        </span>
      ) : null}
    </span>
  );
}

function CharacterIdentity({ model }: { model: CharacterMenuModel }) {
  return (
    <span className={classes.identityText}>
      <span className={classes.identityName}>{model.title}</span>
      <span className={classes.identitySub}>{model.subtitle}</span>
    </span>
  );
}

function OtherCharLeading({
  meta,
  loading,
}: {
  meta: CharacterMeta;
  loading: boolean;
}) {
  return loading ? (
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
  );
}

function OtherCharLabel({ meta }: { meta: CharacterMeta }) {
  return (
    <span className={classes.menuCharLabel}>
      <span className={classes.menuCharName}>
        {meta.name || "Nowy Bohater"}
      </span>
      <span className={classes.menuCharSub}>
        {characterSubtitle(meta.raceId, meta.classId)}
      </span>
    </span>
  );
}

/** Desktop: flat bar item that always opens the character dropdown. */
export function CharacterSwitcher() {
  const [opened, setOpened] = useState(false);
  const model = useCharacterMenu(() => setOpened(false));
  const hasAccount = isFirebaseConfigured;

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      position="bottom-start"
      width="target"
      offset={14}
      radius="md"
      classNames={{
        dropdown: classes.menuDropdown,
        item: classes.menuItem,
        itemLabel: classes.menuItemLabel,
        label: classes.menuLabel,
        divider: classes.menuDivider,
      }}
    >
      <Menu.Target>
        <PlainButton className={classes.switcher} aria-label="Menu postaci">
          <CharacterAvatar model={model} size={32} />
          <CharacterIdentity model={model} />
          <ChevronDown size={16} className={classes.switcherChevron} />
        </PlainButton>
      </Menu.Target>
      <Menu.Dropdown>
        {model.actions.map((action) => (
          <Menu.Item
            key={action.key}
            leftSection={action.icon}
            onClick={action.onSelect}
          >
            {action.label}
          </Menu.Item>
        ))}
        {model.otherChars.length > 0 ? (
          <>
            {model.actions.length > 0 ? <Menu.Divider /> : null}
            <Menu.Label>Zmień postać</Menu.Label>
            {model.otherChars.map((meta) => (
              <Menu.Item
                key={meta.slug}
                closeMenuOnClick={false}
                title={meta.name}
                disabled={model.loadingSlug !== null}
                leftSection={
                  <OtherCharLeading
                    meta={meta}
                    loading={model.loadingSlug === meta.slug}
                  />
                }
                onClick={() => void model.switchTo(meta)}
              >
                <OtherCharLabel meta={meta} />
              </Menu.Item>
            ))}
          </>
        ) : null}
        {hasAccount ? (
          <>
            {model.actions.length > 0 || model.otherChars.length > 0 ? (
              <Menu.Divider />
            ) : null}
            {model.user ? (
              <>
                <Menu.Label className={classes.menuAccount}>
                  <GoogleIcon size={12} />
                  <span>{model.user.email ?? model.user.displayName}</span>
                </Menu.Label>
                <Menu.Item
                  color="red"
                  leftSection={<LogOut size={15} />}
                  onClick={model.signOut}
                >
                  Wyloguj się
                </Menu.Item>
              </>
            ) : (
              <Menu.Item
                leftSection={<LogIn size={15} />}
                onClick={model.signIn}
              >
                Zaloguj przez Google
              </Menu.Item>
            )}
          </>
        ) : null}
      </Menu.Dropdown>
    </Menu>
  );
}

/** Tablets/phones: avatar in the bar; always opens the app drawer. */
export function CharacterAvatarButton({
  opened,
  onToggle,
}: {
  opened: boolean;
  onToggle: () => void;
}) {
  const model = useCharacterMenu();
  return (
    <PlainButton
      className={classes.avatarButton}
      onClick={onToggle}
      aria-label="Postać i panel"
      aria-expanded={opened}
    >
      <CharacterAvatar model={model} size={30} />
      <ChevronDown size={14} className={classes.switcherChevron} />
    </PlainButton>
  );
}

function DrawerItem({
  icon,
  children,
  onClick,
  danger,
  disabled,
}: {
  icon: ReactNode;
  children: ReactNode;
  onClick: () => void;
  danger?: boolean;
  disabled?: boolean;
}) {
  return (
    <PlainButton
      className={classes.drawerItem}
      data-danger={danger || undefined}
      disabled={disabled}
      onClick={onClick}
    >
      <span className={classes.drawerItemIcon}>{icon}</span>
      <span className={classes.drawerItemLabel}>{children}</span>
    </PlainButton>
  );
}

/** Tablets/phones: top of the app drawer (identity + the same actions as the desktop dropdown). */
export function CharacterDrawerPanel({
  onNavigate,
}: { onNavigate: () => void }) {
  const model = useCharacterMenu(onNavigate);
  return (
    <div className={classes.drawerPanel}>
      <div className={classes.drawerHead}>
        <CharacterAvatar model={model} size={44} />
        <CharacterIdentity model={model} />
      </div>
      {model.actions.length > 0 ? (
        <div className={classes.drawerList}>
          {model.actions.map((action) => (
            <DrawerItem
              key={action.key}
              icon={action.icon}
              onClick={action.onSelect}
            >
              {action.label}
            </DrawerItem>
          ))}
        </div>
      ) : null}
      {model.otherChars.length > 0 ? (
        <div className={classes.drawerList}>
          <div className={classes.drawerLabel}>Zmień postać</div>
          {model.otherChars.map((meta) => (
            <DrawerItem
              key={meta.slug}
              disabled={model.loadingSlug !== null}
              icon={
                <OtherCharLeading
                  meta={meta}
                  loading={model.loadingSlug === meta.slug}
                />
              }
              onClick={() => void model.switchTo(meta)}
            >
              <OtherCharLabel meta={meta} />
            </DrawerItem>
          ))}
        </div>
      ) : null}
      {isFirebaseConfigured ? (
        <div className={classes.drawerList}>
          {model.user ? (
            <>
              <div
                className={[classes.drawerLabel, classes.menuAccount].join(" ")}
              >
                <GoogleIcon size={12} />
                <span>{model.user.email ?? model.user.displayName}</span>
              </div>
              <DrawerItem
                danger
                icon={<LogOut size={15} />}
                onClick={model.signOut}
              >
                Wyloguj się
              </DrawerItem>
            </>
          ) : (
            <DrawerItem icon={<LogIn size={15} />} onClick={model.signIn}>
              Zaloguj przez Google
            </DrawerItem>
          )}
        </div>
      ) : null}
    </div>
  );
}
