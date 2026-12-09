/**
 * Why: what an invited player sees first: the game's name and the table itself. The party already sits there and the
 * last seat is theirs, with their character in it before they click anything. The campaign's picture, if it has one,
 * is the background. Choosing another character in the picker moves it into the seat.
 * Use in: JoinCampaignPage. Keep out: sign-in, saving, joining (the page passes the action).
 */
import { HERO_ART, RACE_ART } from "@/components/shared/handbookArt";
import { isRaceId } from "@/types/enums";
import type { CampaignInvite, InviteCharacter } from "@wrpg/campaign";
import type { ReactNode } from "react";
import s from "./Invitation.module.css";

const artOf = (name: string) => {
  // The same campaign always gets the same picture.
  let sum = 0;
  for (const char of name) sum += char.codePointAt(0) ?? 0;
  return HERO_ART[sum % HERO_ART.length];
};

function Face({ name, raceId, characterImageUrl }: InviteCharacter) {
  const src =
    characterImageUrl ||
    (raceId && isRaceId(raceId) ? RACE_ART[raceId].src : "");
  return src ? (
    <img src={src} alt="" />
  ) : (
    <span className={s.initial}>{name.trim().charAt(0).toUpperCase()}</span>
  );
}

export function Invitation({
  invite,
  seated,
  picker,
  children,
}: {
  invite: CampaignInvite;
  /** The player's character; none = an empty chair. */
  seated?: InviteCharacter;
  /** Choosing who sits in the player's seat (JoinCharacterPicker), above the button. */
  picker?: ReactNode;
  /** The button and what to know before pressing it. */
  children: ReactNode;
}) {
  return (
    <section className={s.invitation} aria-labelledby="invite-title">
      <img
        className={s.art}
        src={invite.coverUrl ?? artOf(invite.name)}
        alt=""
      />
      <div className={s.scrim} />
      <div className={s.content}>
        <header className={s.head}>
          <p className={s.from}>{invite.gmName} zaprasza cię do gry</p>
          <h1 id="invite-title" className={s.title}>
            {invite.name}
          </h1>
        </header>
        <ul className={s.seats} aria-label="Przy stole">
          {invite.characters.map((character, index) => (
            <li key={index} className={s.seat}>
              <span className={s.face}>
                <Face {...character} />
              </span>
              <span className={s.name}>{character.name}</span>
            </li>
          ))}
          <li className={s.seat} data-mine data-empty={!seated || undefined}>
            {/* Keyed, so a newly chosen character visibly takes the seat. */}
            <span key={seated?.name} className={s.face}>
              {seated ? <Face {...seated} /> : null}
            </span>
            <span className={s.name}>{seated?.name ?? "Twoje miejsce"}</span>
          </li>
        </ul>
        {picker ? <div className={s.picker}>{picker}</div> : null}
        <div className={s.action}>{children}</div>
      </div>
    </section>
  );
}
