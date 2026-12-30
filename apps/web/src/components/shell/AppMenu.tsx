/**
 * Why: the one menu of the app, behind a small portrait in the corner of the top bar. It holds what is needed now
 * and then rather than all the time, in groups: "Postacie" (the open character and the others, each with a "⋯" for
 * its rare actions such as the JSON export), "Mistrz gry" (campaigns the user runs, only when there are any), the
 * handbook, "Panel admina" (admins only), "Zgłoś problem" (the report dialog with a screenshot, from minalytics)
 * and the account.
 * Most players have one character and never switch during play, so the bar gives it only a portrait. While the
 * user runs a campaign (gmPlace) the corner shows that campaign and its group comes first.
 * Without a character (a GM) the portrait is the account's. Creating a campaign lives on `/`.
 * A Google badge shows the sign-in state: full colour when signed in, greyed and struck through when signed out.
 * Use in: AppTopBar only.
 * Keep out: handbook imports (initial bundle) and the full character list (that is the `/` page).
 */
import { analytics } from "@/analytics";
import { useCampaignList } from "@/campaign/campaignStore";
import { useGmCampaign } from "@/campaign/gmPlace";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import {
  downloadCharacterJson,
  downloadJson,
} from "@/components/characters/characterFile";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  type CharacterMeta,
  loadCharacter,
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
  PlainButton,
  Spinner,
} from "@/ui";
import { campaignOfSlug } from "@wrpg/campaign";
import {
  BookOpen,
  Bug,
  Crown,
  Download,
  LogOut,
  Plug,
  Plus,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { type ReactNode, useState } from "react";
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

/** A character's row with its "⋯", and the menu it opens. */
function CharacterRow({
  name,
  onExport,
  children,
}: {
  name: string;
  onExport: () => void;
  /** The row's MenuItem. */
  children: ReactNode;
}) {
  return (
    <MenuRow>
      {children}
      <MenuItemMore label={`Więcej: ${name}`}>
        <MenuItem leftSection={<Download size={16} />} onSelect={onExport}>
          Eksportuj do JSON
        </MenuItem>
      </MenuItemMore>
    </MenuRow>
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
  const running = useGmCampaign();
  const gmCampaigns = user
    ? campaigns.filter((campaign) => campaign.role === "gm")
    : [];
  /** With the campaign's name for a character playing in one. */
  const subOf = (slug: string | null, race?: string, cls?: string) => {
    const campaign = campaignOfSlug(campaigns, slug);
    const subtitle = characterSubtitle(race, cls);
    return campaign ? `${subtitle} · ${campaign.name}` : subtitle;
  };

  const currentSlug = useCharacterOwnerStore((state) => state.slug);
  const others = user
    ? cloudCharacters.filter((meta) => !isCreated || meta.slug !== currentSlug)
    : [];
  const displayName = name || "Nowy Bohater";
  const shownName = running?.name ?? (isCreated ? displayName : null);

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

  const characterGroup = (
    <>
      <MenuLabel>Postacie</MenuLabel>
      {isCreated ? (
        <CharacterRow
          name={displayName}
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
              sub={subOf(currentSlug, raceId, classId)}
            />
          </MenuItem>
        </CharacterRow>
      ) : null}
      {others.map((meta) => (
        <CharacterRow
          key={meta.slug}
          name={meta.name || "Nowy Bohater"}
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
              sub={subOf(meta.slug, meta.raceId, meta.classId)}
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
    </>
  );
  const campaignGroup = gmCampaigns.length ? (
    <>
      <MenuLabel>Mistrz gry</MenuLabel>
      {gmCampaigns.slice(0, MAX_CAMPAIGNS).map((campaign) => (
        <MenuItem
          key={campaign.id}
          leftSection={<Crown size={16} />}
          onSelect={() => navigate(`/campaigns/${campaign.id}`)}
        >
          {campaign.name}
        </MenuItem>
      ))}
      {gmCampaigns.length > MAX_CAMPAIGNS ? (
        <MenuItem
          leftSection={<Crown size={16} />}
          onSelect={() => navigate("/campaigns")}
        >
          Wszystkie kampanie
        </MenuItem>
      ) : null}
    </>
  ) : null;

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
          aria-label={
            running
              ? `Menu: ${running.name}`
              : isCreated
                ? "Menu postaci"
                : "Menu"
          }
        >
          {shownName ? (
            <span className={classes.name} data-gm={!!running || undefined}>
              {shownName}
            </span>
          ) : null}
          <span className={classes.portrait}>
            {running ? (
              <span className={classes.campaign}>
                {running.coverUrl ? (
                  <img src={running.coverUrl} alt="" />
                ) : (
                  <Crown size={18} />
                )}
              </span>
            ) : isCreated ? (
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
      {running ? campaignGroup : characterGroup}
      {gmCampaigns.length ? <MenuDivider /> : null}
      {running ? characterGroup : campaignGroup}

      <MenuDivider />
      <MenuItem
        leftSection={<BookOpen size={16} />}
        onSelect={() => navigate("/wiki")}
      >
        Podręcznik
      </MenuItem>
      {user?.mcpEnabled && (
        <MenuItem
          leftSection={<Plug size={16} />}
          onSelect={() => navigate("/integracje")}
        >
          Integracje MCP
        </MenuItem>
      )}
      {user?.isAdmin && (
        <MenuItem
          leftSection={<ShieldCheck size={16} />}
          onSelect={() => navigate("/admin")}
        >
          Panel admina
        </MenuItem>
      )}
      <MenuItem
        leftSection={<Bug size={16} />}
        onSelect={() => void analytics.openFeedback()}
      >
        Zgłoś problem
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
