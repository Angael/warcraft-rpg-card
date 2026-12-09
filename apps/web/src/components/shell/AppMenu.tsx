/**
 * Why: the one menu of the app, behind a small portrait in the corner of the top bar. It holds what is needed now
 * and then rather than all the time: the other places (handbook, campaigns), another character, export, the
 * account. Most players have one character and never switch during play, so the bar gives it only a portrait.
 * Without a character (a GM) the portrait is the account's.
 * A Google badge shows the sign-in state: full colour when signed in, greyed and struck through when signed out.
 * Use in: AppTopBar only.
 * Keep out: handbook imports (initial bundle) and the full character list (that is the `/` page).
 */
import { analytics } from "@/analytics";
import { useCampaignList } from "@/campaign/campaignStore";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import { downloadCharacterJson } from "@/components/characters/characterFile";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import { useAuthStore } from "@/store/useAuthStore";
import {
  Avatar,
  Menu,
  MenuDivider,
  MenuItem,
  MenuLabel,
  PlainButton,
  Spinner,
} from "@/ui";
import {
  BookOpen,
  Crown,
  Download,
  LogOut,
  Plus,
  ScrollText,
  UserRound,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import classes from "./AppMenu.module.css";

/** More than this many campaigns are on the `/campaigns` page. */
const MAX_CAMPAIGNS = 4;

function TwoLines({ title, sub }: { title: string; sub: string }) {
  return (
    <span className={classes.lines}>
      <span>{title}</span>
      <span className={classes.sub}>{sub}</span>
    </span>
  );
}

export function AppMenu() {
  const navigate = useNavigate();
  const [opened, setOpened] = useState(false);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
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
  const campaigns = useCampaignList().list ?? [];

  const currentSlug = useCharacterOwnerStore((state) => state.slug);
  const others = user
    ? cloudCharacters.filter((meta) => !isCreated || meta.slug !== currentSlug)
    : [];
  const displayName = name || "Nowy Bohater";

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
      {isCreated ? (
        <MenuItem
          leftSection={<ScrollText size={16} />}
          onSelect={() => navigate("/info")}
        >
          <TwoLines
            title={displayName}
            sub={characterSubtitle(raceId, classId)}
          />
        </MenuItem>
      ) : (
        <MenuItem
          leftSection={<Plus size={16} />}
          onSelect={() => navigate("/create")}
        >
          Stwórz postać
        </MenuItem>
      )}
      <MenuItem
        leftSection={<BookOpen size={16} />}
        onSelect={() => navigate("/wiki")}
      >
        Podręcznik
      </MenuItem>
      {cloudEnabled ? (
        <>
          {campaigns.slice(0, MAX_CAMPAIGNS).map((campaign) => (
            <MenuItem
              key={campaign.id}
              leftSection={
                campaign.role === "gm" ? (
                  <Crown size={16} />
                ) : (
                  <Users size={16} />
                )
              }
              onSelect={() => navigate(`/campaigns/${campaign.id}`)}
            >
              <TwoLines
                title={campaign.name}
                sub={
                  campaign.role === "gm"
                    ? "Prowadzisz"
                    : `Prowadzi ${campaign.gmName}`
                }
              />
            </MenuItem>
          ))}
          <MenuItem
            leftSection={<Plus size={16} />}
            onSelect={() => navigate("/campaigns")}
          >
            {campaigns.length > MAX_CAMPAIGNS
              ? "Wszystkie kampanie"
              : "Nowa kampania"}
          </MenuItem>
        </>
      ) : null}

      {others.length ? (
        <>
          <MenuDivider />
          <MenuLabel>Zmień postać</MenuLabel>
          {others.map((meta) => (
            <MenuItem
              key={meta.slug}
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
          ))}
        </>
      ) : null}

      {isCreated || cloudEnabled ? <MenuDivider /> : null}
      {isCreated ? (
        <MenuItem
          leftSection={<Download size={16} />}
          onSelect={() => {
            analytics.track("character_exported");
            downloadCharacterJson(exportJSON(), name);
          }}
        >
          Eksportuj do JSON
        </MenuItem>
      ) : null}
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
