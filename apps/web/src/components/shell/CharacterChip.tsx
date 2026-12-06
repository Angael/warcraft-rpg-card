import { analytics } from "@/analytics";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import { downloadCharacterJson } from "@/components/characters/characterFile";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { SHEET_PATHS } from "@/components/shell/sheetPaths";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  loadCharacter,
  nameToSlug,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import {
  cloudMirrorFor,
  setCloudLoadInProgress,
} from "@/store/persistence/characterSync";
import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/useAuthStore";
/**
 * Why: the active character control in the top bar: `CharacterSwitcher`, a flat bar item (avatar + name +
 * chevron) that opens a small dropdown on every screen size (sheet, export, switch to another cloud character,
 * Google account). These are rare actions, so phones get the same dropdown, not a drawer.
 * Home (`/`) is NOT in here: it is a link of its own in the bar.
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

type MenuAction = {
  key: string;
  label: string;
  icon: ReactNode;
  onSelect: () => void;
  danger?: boolean;
};

/** Everything the dropdown needs; `onNavigate` closes it. */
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
  const cloudChars = useCloudCharacterListStore((state) => state.characters);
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
    setCloudLoadInProgress(true);
    try {
      const raw = await loadCharacter(meta.slug);
      if (
        !raw ||
        !importJSON(JSON.stringify(raw), {
          source: "cloud",
          mirror: cloudMirrorFor(user.id, meta.slug),
        }).success
      )
        return;
      analytics.track("character_loaded", { source: "cloud" });
      go("/info");
    } catch {
      // Network failure: stay on the current character; the `/` page shows detailed errors.
    } finally {
      setCloudLoadInProgress(false);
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

/** Flat bar item that always opens the character dropdown. */
export function CharacterSwitcher() {
  const [opened, setOpened] = useState(false);
  const model = useCharacterMenu(() => setOpened(false));
  const hasAccount = useAuthStore((state) => state.cloudEnabled);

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
                  <span>{model.user.email}</span>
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
