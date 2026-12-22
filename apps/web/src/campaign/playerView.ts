/**
 * Why: the GM looking at the table as a player. It is in the address, because the switch is in the top bar and what it
 * changes is on the page.
 * Use in: AppTopBar (the switch) and CampaignPage. Keep out: what players see (packages/campaign `viewForPlayer`).
 */
import { useSearchParams } from "react-router";

export const PLAYER_VIEW = "Widok gracza";
const KEY = "widok";
const VALUE = "gracz";

export const usePlayerView = () => {
  const [params, setParams] = useSearchParams();
  const setOn = (isOn: boolean) =>
    setParams(isOn ? { [KEY]: VALUE } : {}, {
      replace: true,
      preventScrollReset: true,
    });
  return [params.get(KEY) === VALUE, setOn] as const;
};
