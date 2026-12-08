/**
 * Why: the fight on the sheet outside battle mode, in as little as possible: the battle button says whose turn it
 * is, and the character's own statuses stand under it.
 * Use in: AppSidebar. The whole fight is FightPanel, inside battle mode.
 */
import { turnStateOf, useOwnCampaign } from "../ownCampaign";
import { turnsLabel } from "../statuses";
import s from "./OwnTurn.module.css";
import { EndedStatuses, StatusMark } from "./StatusMark";

/** Texts for the battle button; null between fights. */
export function useTurnLabel(): {
  title: string;
  detail: string;
  isMine: boolean;
} | null {
  const own = useOwnCampaign();
  const turn = own && turnStateOf(own.view, own.me.id);
  if (!turn) return null;
  const { round, isMine, activeName, wait } = turn;
  return {
    isMine,
    title: isMine ? "Twoja tura" : `Tura: ${activeName}`,
    detail: [
      `Runda ${round}`,
      wait === 1 ? "potem ty" : wait ? `twoja za ${turnsLabel(wait)}` : "",
    ]
      .filter(Boolean)
      .join(", "),
  };
}

export function OwnStatuses() {
  const me = useOwnCampaign()?.me;
  if (!me?.statuses.length && !me?.ended.length) return null;
  return (
    <div className={s.statuses}>
      {me.statuses.map((status) => (
        <StatusMark key={status.id} status={status} />
      ))}
      <EndedStatuses names={me.ended} />
    </div>
  );
}
