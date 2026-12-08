/**
 * Why: the first thing on `/`. With an active character it is that character's banner (their class-path art,
 * portrait, crest, level) and a one-click way back into the sheet; without one it is an invitation, slowly
 * cycling the handbook's chapter art behind a "create a character" call to action.
 * Use in: HomePage. `HomeHeroView` is the store-free view (stories); `HomeHero` wires the active character.
 * Keep out: character list / import logic (CharacterRoster) and handbook data imports.
 */
import { useOwnPlace } from "@/campaign/ownCampaign";
import {
  HERO_ART,
  RACE_ART,
  classArt,
  classEmblem,
  pathArt,
} from "@/components/shared/handbookArt";
import {
  WOW_CLASS_NAMES_BY_ID,
  WOW_RACE_NAMES_BY_ID,
} from "@/lib/wowReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { isClassId, isRaceId } from "@/types/enums";
import { Button } from "@/ui";
import { entryHref } from "@/wiki/lib/kinds";
import { ArrowRight, BookOpen, Plus, ScrollText, Users } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Link } from "react-router";
import s from "./HomeHero.module.css";

export interface HeroCharacter {
  name: string;
  raceId?: string;
  classId?: string;
  pathId?: string;
  level?: number;
  imageUrl?: string;
  campaign?: { id: string; name: string };
}

/** Path art when the character has a path, else class art, else none. */
function bannerArt(c: HeroCharacter): string | undefined {
  const classId = c.classId ?? "";
  return (
    pathArt(c.pathId ?? "") ??
    (isClassId(classId) ? classArt(classId) : undefined)
  );
}

function CharacterBanner({ character }: { character: HeroCharacter }) {
  const [artFailed, setArtFailed] = useState(false);
  const rawClassId = character.classId ?? "";
  const classId = isClassId(rawClassId) ? rawClassId : undefined;
  const rawRaceId = character.raceId ?? "";
  const raceId = isRaceId(rawRaceId) ? rawRaceId : undefined;
  const preferred = bannerArt(character);
  // A path picture that fails to load falls back to the class picture.
  const art =
    artFailed && classId ? classArt(classId) : (preferred ?? undefined);
  const portrait = character.imageUrl || (raceId ? RACE_ART[raceId].src : "");
  const name = character.name || "Nowy Bohater";

  return (
    <section
      className={`${s.hero} ${s.character}`}
      aria-labelledby="hero-title"
    >
      {art ? (
        <>
          <img className={s.blur} src={art} alt="" aria-hidden="true" />
          <img
            className={s.art}
            src={art}
            alt=""
            onError={() => setArtFailed(true)}
          />
        </>
      ) : null}
      <div className={s.scrim} />
      {classId ? (
        <img
          className={s.watermark}
          src={classEmblem(classId)}
          alt=""
          aria-hidden="true"
        />
      ) : null}

      <div className={s.content}>
        <div className={s.identity}>
          <div className={s.portrait}>
            {portrait ? (
              <img src={portrait} alt="" />
            ) : (
              <span className={s.initial}>
                {(name.trim().charAt(0) || "?").toUpperCase()}
              </span>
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
            <span className={s.overline}>Aktywna postać</span>
            <h1
              id="hero-title"
              className={`${s.title} ${name.length > 32 ? s.titleLong : ""}`}
            >
              {name}
            </h1>
            <p className={s.meta}>
              {character.level ? (
                <span className={s.level}>Poziom {character.level}</span>
              ) : null}
              <span>
                {[
                  raceId && WOW_RACE_NAMES_BY_ID[raceId],
                  classId && WOW_CLASS_NAMES_BY_ID[classId],
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </p>
          </div>
        </div>

        <div className={s.actions}>
          <Button
            component={Link}
            to="/info"
            size="md"
            rightSection={<ArrowRight size={16} />}
          >
            Otwórz kartę
          </Button>
          {character.campaign ? (
            <Button
              component={Link}
              to={`/campaigns/${character.campaign.id}`}
              variant="default"
              size="md"
              className={s.onArt}
              leftSection={<Users size={16} />}
            >
              {character.campaign.name}
            </Button>
          ) : null}
          {classId ? (
            <Button
              component={Link}
              to={entryHref(classId)}
              variant="default"
              size="md"
              className={s.onArt}
              leftSection={<BookOpen size={16} />}
            >
              {WOW_CLASS_NAMES_BY_ID[classId]} w podręczniku
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function IntroBanner({ onCreate }: { onCreate: () => void }) {
  return (
    <section
      className={`${s.hero} ${s.intro}`}
      aria-labelledby="hero-title"
      style={{ "--slides": HERO_ART.length } as CSSProperties}
    >
      <div className={s.slides} aria-hidden="true">
        {HERO_ART.map((src, i) => (
          <img
            key={src}
            className={s.slide}
            src={src}
            alt=""
            loading={i === 0 ? "eager" : "lazy"}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </div>
      <div className={s.scrim} />

      <div className={s.content}>
        <div className={s.titles}>
          <span className={s.overline}>Warcraft RPG · edycja 10.1</span>
          <h1 id="hero-title" className={`${s.title} ${s.titleBig}`}>
            Wyrusz na przygodę
          </h1>
          <p className={s.lead}>
            Stwórz bohatera w kreatorze, prowadź jego kartę w trakcie sesji
            i&nbsp;sięgaj do pełnego podręcznika: klas, ścieżek, zdolności
            i&nbsp;bestiariusza.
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
      </div>
    </section>
  );
}

export function HomeHeroView({
  character,
  onCreate,
}: {
  /** Active, created character; `undefined` shows the invitation. */
  character?: HeroCharacter;
  onCreate: () => void;
}) {
  return character ? (
    <CharacterBanner
      key={character.pathId ?? character.classId}
      character={character}
    />
  ) : (
    <IntroBanner onCreate={onCreate} />
  );
}

export function HomeHero({ onCreate }: { onCreate: () => void }) {
  const character = useCharacterStore((state) => state.character);
  const { summary } = useOwnPlace();
  return (
    <HomeHeroView
      onCreate={onCreate}
      character={
        character.isCreated
          ? {
              name: character.name,
              raceId: character.raceId,
              classId: character.classId,
              pathId: character.pathId || undefined,
              level: character.experience?.level,
              imageUrl: character.characterImageUrl,
              campaign: summary ?? undefined,
            }
          : undefined
      }
    />
  );
}
