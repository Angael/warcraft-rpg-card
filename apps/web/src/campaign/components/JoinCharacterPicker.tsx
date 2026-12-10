import { characterSubtitle } from "@/components/characters/CharacterRow";
/**
 * Why: on the invite page, which of the player's characters takes their seat: a grid of small portrait tiles on the
 * invitation's art, the chosen one lit, and "Stwórz nową" as the last tile. A character already playing in another
 * campaign is shown but cannot be chosen.
 * Use in: JoinCampaignPage, as Invitation's `picker`. Keep out: saving and joining (the page does that).
 */
import { RACE_ART } from "@/components/shared/handbookArt";
import { isRaceId } from "@/types/enums";
import { PlainButton } from "@/ui";
import { Check, Plus } from "lucide-react";
import type { JoinCandidate } from "../joinCandidates";
import s from "./JoinCharacterPicker.module.css";

export function JoinCharacterPicker({
  candidates,
  pickedSlug,
  canPick,
  disabled,
  onPick,
  onCreate,
}: {
  candidates: readonly JoinCandidate[];
  pickedSlug?: string;
  /** Free to sit at this table (plays in no other campaign). */
  canPick: (candidate: JoinCandidate) => boolean;
  disabled?: boolean;
  onPick: (candidate: JoinCandidate) => void;
  onCreate: () => void;
}) {
  return (
    <ul className={s.grid} aria-label="Wybierz postać">
      {candidates.map((candidate) => {
        const free = canPick(candidate);
        const picked = candidate.slug === pickedSlug;
        const portrait =
          candidate.characterImageUrl ||
          (candidate.raceId && isRaceId(candidate.raceId)
            ? RACE_ART[candidate.raceId].src
            : "");
        return (
          <li key={candidate.slug}>
            <PlainButton
              className={s.tile}
              aria-pressed={picked}
              disabled={disabled || !free}
              onClick={() => onPick(candidate)}
            >
              <span className={s.face} aria-hidden="true">
                {portrait ? (
                  <img src={portrait} alt="" loading="eager" />
                ) : (
                  <span className={s.initial}>
                    {candidate.name.trim().charAt(0).toUpperCase() || "?"}
                  </span>
                )}
              </span>
              <span className={s.text}>
                <span className={s.name}>{candidate.name}</span>
                <span className={s.sub}>
                  {!free && candidate.campaign
                    ? `Gra w: ${candidate.campaign.name}`
                    : characterSubtitle(candidate.raceId, candidate.classId) ||
                      "—"}
                </span>
              </span>
              {picked ? (
                <span className={s.check} aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
              ) : null}
            </PlainButton>
          </li>
        );
      })}
      <li>
        <PlainButton
          className={`${s.tile} ${s.create}`}
          disabled={disabled}
          onClick={onCreate}
        >
          <span className={s.face} aria-hidden="true">
            <Plus size={22} />
          </span>
          <span className={s.text}>
            <span className={s.name}>Stwórz nową</span>
            <span className={s.sub}>Wrócisz tu po kreatorze</span>
          </span>
        </PlainButton>
      </li>
    </ul>
  );
}
