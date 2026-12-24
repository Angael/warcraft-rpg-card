/** Shows personal statuses in the sidebar outside battle mode. Turn details live in TurnDock. */
import { useOwnCampaign } from "../ownCampaign";
import s from "./OwnTurn.module.css";
import { EndedStatuses, StatusMark } from "./StatusMark";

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
