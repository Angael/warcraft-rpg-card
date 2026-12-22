/**
 * Why: the top of `/` as one piece: a big art banner for the chosen game and, along its bottom, a swipeable rail of
 * every game the player has (characters and the campaigns they run) plus "new character" / "new campaign". Picking a
 * tile swaps the banner: its picture, portrait or crown and the facts (level, path, campaign, last save). With
 * nothing chosen the banner is the invitation, cycling the handbook's chapter art.
 * Use in: GamesRoster (which owns loading, deleting and the dialogs). Store-free, so stories can show every state.
 * Keep out: data fetching, confirms and handbook data imports (home stays in the light bundle).
 */
import {
  HERO_ART,
  RACE_ART,
  classArt,
  classEmblem,
  pathArt,
} from "@/components/shared/handbookArt";
import { CHARACTER_IDENTITIES, isClassId, isRaceId } from "@/types/enums";
import {
  Badge,
  Button,
  FactStrip,
  IconButton,
  PlainButton,
  Readout,
  cx,
} from "@/ui";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  Loader2,
  Plus,
  ScrollText,
  ShieldCheck,
  Swords,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link } from "react-router";
import { characterSubtitle } from "./CharacterRow";
import s from "./GamesStage.module.css";

export interface StageCharacter {
  kind: "character";
  key: string;
  name: string;
  raceId?: string;
  classId?: string;
  /** Known only for the open character (cloud listings carry race and class only). */
  originId?: string;
  pathId?: string;
  level?: number;
  imageUrl?: string;
  savedAt?: string;
  /** The campaign it plays in. */
  campaign?: { id: string; name: string; inCombat?: boolean };
  /** The open character: the banner offers its sheet. */
  isCurrent?: boolean;
  isLoading?: boolean;
  onSelect: () => void;
  onDelete?: () => void;
}

export interface StageCampaign {
  kind: "campaign";
  key: string;
  id: string;
  name: string;
  coverUrl?: string;
  characterCount: number;
  inCombat: boolean;
  onSelect: () => void;
  onDelete?: () => void;
}

export type StageItem = StageCharacter | StageCampaign;

export interface GamesStageViewProps {
  /** `undefined` while the account and cloud list resolve: the rail shows placeholders. */
  items?: StageItem[];
  /** The tile shown in the banner; none = the invitation. */
  focusKey?: string | null;
  onCreate: () => void;
  onImport: () => void;
  /** Hidden without cloud saves. */
  newCampaign?: { hint: string; onClick: () => void };
  busy?: boolean;
  isAdmin?: boolean;
}

const formatSaved = (iso: string) => {
  try {
    return new Date(iso).toLocaleString("pl-PL", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

const identityName = (id?: string) =>
  id ? CHARACTER_IDENTITIES[id]?.name : undefined;

/** A stable chapter picture for a campaign without its own cover. */
const fallbackCover = (id: string) => {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return HERO_ART[Math.abs(hash) % HERO_ART.length];
};

const characterArt = (c: Pick<StageCharacter, "classId" | "pathId">) => {
  const classId = c.classId && isClassId(c.classId) ? c.classId : undefined;
  return pathArt(c.pathId ?? "") ?? (classId ? classArt(classId) : undefined);
};

const portraitOf = (c: Pick<StageCharacter, "imageUrl" | "raceId">) =>
  c.imageUrl || (c.raceId && isRaceId(c.raceId) ? RACE_ART[c.raceId].src : "");

const initialOf = (name: string) =>
  (name.trim().charAt(0) || "?").toUpperCase();

/* ---------- banner art ---------- */

/** One picture, crisp on the right and blurred over the whole banner; a failed path picture falls back to the class. */
function BannerArt({ src, fallback }: { src?: string; fallback?: string }) {
  const [failed, setFailed] = useState(false);
  const art = failed ? fallback : src;
  if (!art) return null;
  return (
    <div className={s.artLayer} aria-hidden="true">
      <img className={s.blur} src={art} alt="" />
      <img className={s.art} src={art} alt="" onError={() => setFailed(true)} />
    </div>
  );
}

function IntroArt() {
  return (
    <div
      className={s.slides}
      aria-hidden="true"
      style={{ "--slides": HERO_ART.length } as CSSProperties}
    >
      {HERO_ART.map((src, i) => (
        <img
          key={src}
          className={s.slide}
          src={src}
          alt=""
          loading="eager"
          style={{ "--i": i } as CSSProperties}
        />
      ))}
    </div>
  );
}

/* ---------- banner content ---------- */

function CharacterDetails({ c }: { c: StageCharacter }) {
  const classId = c.classId && isClassId(c.classId) ? c.classId : undefined;
  const portrait = portraitOf(c);
  const name = c.name || "Nowy Bohater";
  const origin = identityName(c.originId);
  const path = identityName(c.pathId);
  const facts: ReactNode[] = [];
  if (c.level)
    facts.push(<Readout key="lvl" size="sm" label="Poziom" value={c.level} />);
  if (origin)
    facts.push(
      <Readout key="origin" size="sm" label="Pochodzenie" value={origin} />,
    );
  facts.push(
    <Readout
      key="path"
      size="sm"
      label="Ścieżka"
      value={path ?? (c.isCurrent ? "jeszcze nie wybrana" : "—")}
    />,
  );
  if (c.savedAt)
    facts.push(
      <Readout
        key="saved"
        size="sm"
        label="Ostatni zapis"
        className={s.optionalFact}
        value={formatSaved(c.savedAt)}
      />,
    );

  return (
    <>
      <div className={s.identity}>
        <div className={s.portrait}>
          {portrait ? (
            <img src={portrait} alt="" />
          ) : (
            <span className={s.initial}>{initialOf(name)}</span>
          )}
          {classId ? (
            <img
              className={s.crest}
              src={classEmblem(classId)}
              alt=""
              aria-hidden="true"
            />
          ) : null}
        </div>
        <div className={s.titles}>
          <span className={s.overline}>
            {c.isCurrent ? "Aktywna postać" : "Wczytywanie postaci…"}
          </span>
          <h1
            id="hero-title"
            className={cx(s.title, name.length > 32 && s.titleLong)}
          >
            {name}
          </h1>
          <p className={s.meta}>
            {characterSubtitle(c.raceId, c.classId) || "Bez rasy i klasy"}
          </p>
        </div>
      </div>
      <FactStrip className={s.facts}>{facts}</FactStrip>
      <div className={s.actions}>
        <Button
          component={Link}
          to="/info"
          size="md"
          disabled={!c.isCurrent}
          rightSection={<ArrowRight size={16} />}
        >
          Otwórz kartę
        </Button>
        {c.campaign ? (
          <Button
            component={Link}
            to={`/campaigns/${c.campaign.id}`}
            variant="default"
            size="md"
            className={s.onArt}
            leftSection={<Users size={16} />}
            rightSection={
              c.campaign.inCombat ? (
                <Badge
                  size="xs"
                  variant="filled"
                  tone="danger"
                  leftSection={<Swords size={11} />}
                >
                  Walka
                </Badge>
              ) : null
            }
          >
            {c.campaign.name}
          </Button>
        ) : null}
      </div>
    </>
  );
}

function CampaignDetails({ c }: { c: StageCampaign }) {
  return (
    <>
      <div className={s.identity}>
        <div className={cx(s.portrait, s.gmPortrait)}>
          <Crown size={44} />
        </div>
        <div className={s.titles}>
          <span className={s.overline}>Prowadzisz jako mistrz gry</span>
          <h1
            id="hero-title"
            className={cx(s.title, c.name.length > 32 && s.titleLong)}
          >
            {c.name}
          </h1>
          <p className={s.meta}>Kampania</p>
        </div>
      </div>
      <FactStrip className={s.facts}>
        <Readout size="sm" label="Postacie" value={c.characterCount} />
        <Readout
          size="sm"
          label="Stan"
          tone={c.inCombat ? "danger" : undefined}
          value={c.inCombat ? "Trwa walka" : "Poza walką"}
        />
      </FactStrip>
      <div className={s.actions}>
        <Button
          component={Link}
          to={`/campaigns/${c.id}`}
          size="md"
          rightSection={<ArrowRight size={16} />}
        >
          Otwórz kampanię
        </Button>
      </div>
    </>
  );
}

function IntroDetails({
  onCreate,
  hasGames,
}: {
  onCreate: () => void;
  hasGames: boolean;
}) {
  return (
    <>
      <div className={s.titles}>
        <span className={s.overline}>Warcraft RPG · edycja 10.1</span>
        <h1 id="hero-title" className={cx(s.title, s.titleBig)}>
          Wyrusz na przygodę
        </h1>
        <p className={s.lead}>
          {hasGames
            ? "Wybierz postać lub kampanię poniżej albo stwórz nowego bohatera."
            : "Stwórz bohatera w kreatorze, prowadź jego kartę w trakcie sesji i\u00a0sięgaj do pełnego podręcznika: klas, ścieżek, zdolności i\u00a0bestiariusza."}
        </p>
      </div>
      <div className={s.actions}>
        <Button size="md" leftSection={<Plus size={16} />} onClick={onCreate}>
          Stwórz postać
        </Button>
        <Button
          component={Link}
          to="/wiki"
          variant="default"
          size="md"
          className={s.onArt}
          leftSection={<ScrollText size={16} />}
        >
          Otwórz podręcznik
        </Button>
      </div>
    </>
  );
}

/* ---------- rail ---------- */

function Tile({ item, active }: { item: StageItem; active: boolean }) {
  const isCampaign = item.kind === "campaign";
  const art = isCampaign
    ? (item.coverUrl ?? fallbackCover(item.id))
    : characterArt(item);
  const name = item.name || "Nowy Bohater";
  const portrait = isCampaign ? "" : portraitOf(item);
  const sub = isCampaign
    ? `Mistrz gry · postacie: ${item.characterCount}`
    : characterSubtitle(item.raceId, item.classId) || "—";
  const inCombat = isCampaign ? item.inCombat : item.campaign?.inCombat;
  const label = isCampaign
    ? `${name} (mistrz gry): pokaż kampanię`
    : item.isCurrent
      ? `${name} (aktywna): pokaż`
      : `${name}: wybierz`;

  return (
    <li className={s.tileSlot}>
      <div className={s.tile} data-active={active || undefined}>
        <PlainButton
          className={s.tileMain}
          onClick={item.onSelect}
          disabled={!isCampaign && item.isLoading}
          aria-label={label}
          aria-current={active || undefined}
        >
          {art ? (
            <img className={s.tileArt} src={art} alt="" loading="lazy" />
          ) : null}
          <span className={s.tilePortrait} aria-hidden="true">
            {isCampaign ? (
              <Crown size={22} />
            ) : portrait ? (
              <img src={portrait} alt="" loading="lazy" />
            ) : (
              <span className={s.tileInitial}>{initialOf(name)}</span>
            )}
          </span>
          <span className={s.tileText}>
            <span className={s.tileName}>{name}</span>
            <span className={s.tileSub}>{sub}</span>
            {!isCampaign && item.campaign ? (
              <span className={s.tileCampaign}>
                <Users size={12} aria-hidden="true" />
                <span>{item.campaign.name}</span>
                {inCombat ? (
                  <Swords
                    size={12}
                    className={s.tileCombat}
                    aria-label="Trwa walka"
                  />
                ) : null}
              </span>
            ) : null}
            {isCampaign && inCombat ? (
              <span className={cx(s.tileCampaign, s.tileFight)}>
                <Swords size={12} aria-hidden="true" />
                <span>Trwa walka</span>
              </span>
            ) : null}
          </span>
          {!isCampaign && item.isLoading ? (
            <span className={s.tileLoading}>
              <Loader2 size={20} className={s.spin} />
            </span>
          ) : null}
        </PlainButton>
        {item.onDelete && !(item.kind === "character" && item.isLoading) ? (
          <IconButton
            size="sm"
            variant="subtle"
            tone="danger"
            className={s.tileDelete}
            onClick={item.onDelete}
            aria-label={`Usuń ${name}`}
            tooltip={isCampaign ? "Usuń kampanię" : "Usuń postać"}
          >
            <Trash2 size={13} />
          </IconButton>
        ) : null}
      </div>
    </li>
  );
}

/** Whether the rail can scroll further left / right, for its arrow buttons. */
function useScrollEdges() {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [update]);
  const page = (dir: 1 | -1) =>
    ref.current?.scrollBy({
      left: dir * ref.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  return { ref, edges, page, update };
}

function Rail({
  items,
  focusKey,
  onCreate,
  onImport,
  newCampaign,
  busy,
  isAdmin,
}: GamesStageViewProps) {
  const { ref, edges, page, update } = useScrollEdges();
  // Items arrive after the first paint (cloud list): re-measure, and bring the shown tile into view.
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run when the list or the shown tile changes
  useEffect(() => {
    update();
    const el = ref.current?.querySelector<HTMLElement>("[data-active]");
    const rail = ref.current;
    if (!el || !rail) return;
    const left = el.offsetLeft - rail.offsetLeft;
    if (
      left < rail.scrollLeft ||
      left + el.offsetWidth > rail.scrollLeft + rail.clientWidth
    )
      rail.scrollTo({ left: left - 8, behavior: "smooth" });
  }, [items?.length, focusKey]);

  const count = items?.length ?? 0;
  return (
    <section className={s.rail} aria-labelledby="games-title">
      <div className={s.railHead}>
        <h2 id="games-title" className={s.railTitle}>
          Twoje gry
          {count ? <span className={s.railCount}>{count}</span> : null}
        </h2>
        <div className={s.railTools}>
          {isAdmin ? (
            <Link to="/admin" className={s.adminLink}>
              <ShieldCheck size={14} /> Panel admina
            </Link>
          ) : null}
          {edges.start && edges.end ? null : (
            <>
              <IconButton
                size="md"
                variant="subtle"
                className={s.arrow}
                onClick={() => page(-1)}
                disabled={edges.start}
                tooltip="Poprzednie"
              >
                <ChevronLeft size={18} />
              </IconButton>
              <IconButton
                size="md"
                variant="subtle"
                className={s.arrow}
                onClick={() => page(1)}
                disabled={edges.end}
                tooltip="Następne"
              >
                <ChevronRight size={18} />
              </IconButton>
            </>
          )}
        </div>
      </div>
      <ul ref={ref} className={s.track} aria-busy={items ? undefined : true}>
        {items ? (
          <>
            {items.map((item) => (
              <Tile key={item.key} item={item} active={item.key === focusKey} />
            ))}
            <li className={s.tileSlot}>
              <div className={cx(s.tile, s.addTile)}>
                <PlainButton
                  className={s.tileMain}
                  onClick={onCreate}
                  disabled={busy}
                >
                  <span
                    className={cx(s.tilePortrait, s.addMark)}
                    aria-hidden="true"
                  >
                    <Plus size={22} />
                  </span>
                  <span className={s.tileText}>
                    <span className={s.tileName}>Nowa postać</span>
                    <span className={s.tileSub}>Jako gracz, w kreatorze</span>
                  </span>
                </PlainButton>
                <IconButton
                  size="sm"
                  variant="subtle"
                  className={s.tileImport}
                  onClick={onImport}
                  disabled={busy}
                  tooltip="Importuj postać z pliku"
                >
                  <Upload size={14} />
                </IconButton>
              </div>
            </li>
            {newCampaign ? (
              <li className={s.tileSlot}>
                <div className={cx(s.tile, s.addTile)}>
                  <PlainButton
                    className={s.tileMain}
                    onClick={newCampaign.onClick}
                    disabled={busy}
                  >
                    <span
                      className={cx(s.tilePortrait, s.addMark)}
                      aria-hidden="true"
                    >
                      <Crown size={20} />
                    </span>
                    <span className={s.tileText}>
                      <span className={s.tileName}>Nowa kampania</span>
                      <span className={s.tileSub}>{newCampaign.hint}</span>
                    </span>
                  </PlainButton>
                </div>
              </li>
            ) : null}
          </>
        ) : (
          [0, 1, 2].map((i) => (
            <li key={i} className={s.tileSlot}>
              <div className={cx(s.tile, s.skeleton)} />
            </li>
          ))
        )}
      </ul>
    </section>
  );
}

/* ---------- the stage ---------- */

export function GamesStageView(props: GamesStageViewProps) {
  const { items, focusKey, onCreate } = props;
  const focused = items?.find((item) => item.key === focusKey);
  const classId =
    focused?.kind === "character" &&
    focused.classId &&
    isClassId(focused.classId)
      ? focused.classId
      : undefined;

  return (
    <section
      className={cx(s.stage, !focused && s.intro)}
      aria-labelledby="hero-title"
    >
      {focused ? (
        focused.kind === "campaign" ? (
          <BannerArt
            key={focused.key}
            src={focused.coverUrl ?? fallbackCover(focused.id)}
          />
        ) : (
          <BannerArt
            key={`${focused.key}:${focused.pathId ?? ""}:${focused.classId ?? ""}`}
            src={characterArt(focused)}
            fallback={classId ? classArt(classId) : undefined}
          />
        )
      ) : (
        <IntroArt />
      )}
      <div className={s.scrim} />
      {classId ? (
        <img
          key={classId}
          className={s.watermark}
          src={classEmblem(classId)}
          alt=""
          aria-hidden="true"
        />
      ) : null}

      <div className={s.content} key={focused?.key ?? "intro"}>
        {focused ? (
          focused.kind === "campaign" ? (
            <CampaignDetails c={focused} />
          ) : (
            <CharacterDetails c={focused} />
          )
        ) : (
          <IntroDetails onCreate={onCreate} hasGames={Boolean(items?.length)} />
        )}
      </div>

      <Rail {...props} />
    </section>
  );
}
