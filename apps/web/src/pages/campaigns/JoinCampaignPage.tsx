/**
 * Why: the page behind an invite link, `/join/:code`, made so that a player gets from the link to the table in one
 * click: they see the game before signing in, a character is already chosen (also one that is only in this
 * browser or was never saved) in a grid on the invitation itself, and after joining it is open with the party on
 * screen. Without a character the
 * wizard takes over and comes back here (pendingInvite).
 * Use in: App route. Keep out: the campaign itself (CampaignPage) and the look of the table (Invitation).
 */
import { CampaignApiError, campaignApi } from "@/campaign/campaignApi";
import { refreshCampaignList, useCampaignList } from "@/campaign/campaignStore";
import { Invitation } from "@/campaign/components/Invitation";
import { JoinCharacterPicker } from "@/campaign/components/JoinCharacterPicker";
import {
  type JoinCandidate,
  canSit,
  defaultCandidate,
  joinCandidates,
} from "@/campaign/joinCandidates";
import {
  type NewCharacterState,
  readPendingInvite,
  rememberInvite,
} from "@/campaign/pendingInvite";
import { CloudListError } from "@/components/characters/CloudListError";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import {
  loadCharacterFromStorage,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { useSubmit } from "@/lib/useSubmit";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  createCharacter,
  fetchCharactersForUser,
  nameToSlug,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import {
  openCloudSlug,
  saveOpenCharacterNow,
} from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import type { Character } from "@/types/character";
import { Button, EmberwakeLoader, EmptyState } from "@/ui";
import type { CampaignInvite } from "@wrpg/campaign";
import { Link2Off, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import s from "./campaigns.module.css";

/** Key of the open character in the list: its cloud slug, or a placeholder until its first save picks one. */
const NEW_OPEN = "new:open";

/**
 * Key of the character kept in this browser: it was never saved under a slug, so the slug its name would get.
 * Only to hide it behind a cloud character it was most likely uploaded as; it is saved under a fresh slug.
 */
const browserKey = (character: Character) =>
  nameToSlug(character.name || "unnamed");

/** The character kept in this browser from before signing in. */
function useBrowserCharacter(isSignedIn: boolean): Character | null {
  const [character, setCharacter] = useState<Character | null>(null);
  useEffect(() => {
    if (!isSignedIn) return;
    let current = true;
    void Promise.resolve(loadCharacterFromStorage()).then((stored) => {
      if (current && stored.isCreated) setCharacter(stored);
    });
    return () => {
      current = false;
    };
  }, [isSignedIn]);
  return character;
}

const asCandidate = (
  character: Character | null,
  source: JoinCandidate["source"],
  slug: string,
): JoinCandidate | null =>
  character && {
    slug,
    name: character.name || "Nowy Bohater",
    raceId: character.raceId,
    classId: character.classId,
    characterImageUrl: character.characterImageUrl,
    source,
  };

/** First save of the browser's character: a new slug, never over an existing character. */
const saveBrowserCharacter = async (character: Character): Promise<string> => {
  const { slug } = await createCharacter(character.name, {
    ...toPersistedCharacter(character),
  });
  if (!slug) throw new Error("not saved");
  return slug;
};

/** First save of the open character through autosave, so it keeps the slug picked here. */
const saveOpenCharacter = async (character: Character): Promise<string> => {
  const slug = await saveOpenCharacterNow(character);
  if (!slug) throw new Error("not saved");
  return slug;
};

function JoinContent({
  invite,
  code,
}: { invite: CampaignInvite; code: string }) {
  const navigate = useNavigate();
  const { user, cloudEnabled, signInWithGoogle } = useAuthStore();
  const cloud = useCloudCharacterListStore((state) => state.characters);
  const isForeign = useCharacterOwnerStore((state) => state.owner !== null);
  const openSlug = useCharacterOwnerStore((state) => state.slug);
  const opened = useCharacterStore((state) => state.character);
  const open = opened.isCreated && !isForeign ? opened : null;
  const openKey = open && (openSlug ?? NEW_OPEN);
  const inBrowser = useBrowserCharacter(user !== null);
  const campaigns = useCampaignList().list ?? [];
  const state = useLocation().state as NewCharacterState | null;
  const [pickedSlug, setPickedSlug] = useState<string | null>(null);
  const { sending, error, submit, reset } = useSubmit();

  // Remembered from the first look, so a character made or imported by any way from here comes back. Not for the
  // campaign's own GM and players: their next character may be for another game.
  const isInCampaign = campaigns.some(({ id }) => id === invite.id);
  useEffect(() => {
    rememberInvite(isInCampaign ? null : { code, campaign: invite.name });
  }, [isInCampaign, code, invite.name]);

  const candidates = joinCandidates(
    user ? cloud : [],
    [
      asCandidate(open, "open", openKey ?? NEW_OPEN),
      inBrowser && asCandidate(inBrowser, "browser", browserKey(inBrowser)),
    ],
    campaigns,
  );
  const picked =
    candidates.find((c) => c.slug === pickedSlug) ??
    // Just made for this invite: it takes the seat, whoever else could. Found by the current key, because its first
    // save gives it a slug while this page is open.
    (state?.newCharacter
      ? candidates.find((c) => c.slug === openKey && canSit(c, invite.id))
      : undefined) ??
    defaultCandidate(candidates, invite.id, openKey);
  const isMember = picked?.campaign?.id === invite.id;

  const join = async () => {
    if (!user || !picked) return;
    await submit(
      async () => {
        let slug = picked.slug;
        if (picked.source === "open" && open)
          slug = await saveOpenCharacter(open);
        if (picked.source === "browser" && inBrowser)
          slug = await saveBrowserCharacter(inBrowser);
        if (picked.source !== "cloud") await fetchCharactersForUser(user.id);
        if (!isMember) await campaignApi.join(code, slug);
        rememberInvite(null);
        await refreshCampaignList();
        if (slug !== openCloudSlug())
          await openCloudCharacter({ userId: user.id, slug });
        navigate(`/campaigns/${invite.id}`);
      },
      (reason) =>
        reason instanceof CampaignApiError && reason.status === 409
          ? `${picked.name} gra już w innej kampanii.`
          : "Nie udało się dołączyć. Spróbuj ponownie.",
    );
  };

  const createCharacter = async () => {
    // The wizard replaces the open character, so one that lives only here is saved first.
    const isSaved = await submit(async () => {
      if (open && !openSlug) await saveOpenCharacter(open);
    }, `Nie udało się zapisać postaci ${open?.name}. Spróbuj ponownie.`);
    if (!isSaved) return;
    rememberInvite({ code, campaign: invite.name });
    if (open) useCharacterStore.getState().resetCharacter();
    navigate("/create");
  };

  const others = invite.characters.filter(
    ({ mySlug }) =>
      !isMember || mySlug === undefined || mySlug !== picked?.slug,
  );
  return (
    <main className={s.page}>
      <Invitation
        invite={{ ...invite, characters: others }}
        seated={picked}
        picker={
          user && candidates.length ? (
            <JoinCharacterPicker
              candidates={candidates}
              pickedSlug={picked?.slug}
              canPick={(candidate) => canSit(candidate, invite.id)}
              disabled={sending}
              onPick={(candidate) => {
                setPickedSlug(candidate.slug);
                reset();
              }}
              onCreate={() => void createCharacter()}
            />
          ) : null
        }
      >
        {!user ? (
          <>
            <Button
              size="lg"
              variant="default"
              leftSection={<GoogleIcon size={18} />}
              disabled={!cloudEnabled}
              onClick={() => void signInWithGoogle()}
            >
              Zaloguj się i dołącz
            </Button>
            <p>
              {!cloudEnabled
                ? "Serwer jest teraz nieosiągalny. Spróbuj ponownie za chwilę."
                : picked
                  ? "Konto zapisuje twoją postać i pokazuje ją drużynie."
                  : "Postać wybierzesz albo stworzysz w następnym kroku."}
            </p>
          </>
        ) : picked ? (
          <>
            <Button size="lg" loading={sending} onClick={() => void join()}>
              {isMember
                ? `Wróć do gry jako ${picked.name}`
                : `Dołącz jako ${picked.name}`}
            </Button>
            <p>
              Drużyna zobaczy statystyki, zdolności i ekwipunek. Notatki i
              historia postaci zostają tylko twoje.
            </p>
          </>
        ) : (
          <>
            <Button
              size="lg"
              loading={sending}
              leftSection={<Plus size={18} />}
              onClick={() => void createCharacter()}
            >
              Stwórz postać
            </Button>
            <p>
              {candidates.length
                ? "Twoje postacie grają już w innych kampaniach. "
                : ""}
              Po stworzeniu postaci wrócisz prosto tutaj.
            </p>
          </>
        )}
        {error ? (
          <p role="alert" className={s.onArtError}>
            {error}
          </p>
        ) : null}
      </Invitation>
    </main>
  );
}

function LoadInvite({ code }: { code: string }) {
  const { user, isAuthLoading } = useAuthStore();
  const failedFor = useCloudCharacterListStore((state) => state.failedFor);
  const listReady = useCloudCharacterListStore(
    (state) => !user || state.lastFetchedUserId === user.id,
  );
  const { list, failed } = useCampaignList();
  const campaignsReady = !user || list !== null || failed;
  const [invite, setInvite] = useState<CampaignInvite | "invalid" | "failed">();
  useEffect(() => {
    campaignApi
      .invite(code)
      .then(setInvite)
      .catch((reason) => {
        const isInvalid =
          reason instanceof CampaignApiError && reason.status === 404;
        // A dead link must not be where the next character ends up.
        if (isInvalid && readPendingInvite()?.code === code)
          rememberInvite(null);
        setInvite(isInvalid ? "invalid" : "failed");
      });
  }, [code]);

  if (user && failedFor === user.id)
    return (
      <main className={s.page}>
        <CloudListError userId={user.id} />
      </main>
    );
  if (invite === "invalid" || invite === "failed")
    return (
      <main className={s.page}>
        <EmptyState
          framed
          icon={<Link2Off size={30} />}
          title={
            invite === "invalid"
              ? "To zaproszenie już nie działa"
              : "Nie udało się wczytać zaproszenia"
          }
          action={
            invite === "failed" ? (
              <Button variant="light" onClick={() => window.location.reload()}>
                Spróbuj ponownie
              </Button>
            ) : undefined
          }
        >
          {invite === "invalid"
            ? "Poproś mistrza gry o nowy link."
            : "Sprawdź połączenie z internetem."}
        </EmptyState>
      </main>
    );
  if (!invite || isAuthLoading || !listReady || !campaignsReady)
    return <EmberwakeLoader label="Wczytywanie zaproszenia…" />;
  return <JoinContent invite={invite} code={code} />;
}

export function JoinCampaignPage() {
  const { code = "" } = useParams();
  return <LoadInvite key={code} code={code} />;
}
