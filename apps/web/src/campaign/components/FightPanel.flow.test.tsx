// @vitest-environment happy-dom
// When the player's statuses take room in battle mode, and when they do not.
import { render, screen } from "@testing-library/react";
import type { CampaignState } from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import {
  MOCK_CHARACTER_PARTICIPANT as ME,
  MOCK_CHARACTER_ID,
  MOCK_NPC,
  MOCK_RENEWAL,
  mockCampaign,
} from "../mockCampaign";
import { FightPanelView } from "./FightPanel";

const show = (me: typeof ME, state: Partial<CampaignState> = {}) => {
  const view = mockCampaign(MOCK_CHARACTER_ID);
  return render(
    <FightPanelView
      view={{
        ...view,
        state: { ...view.state, participants: [me, MOCK_NPC], ...state },
      }}
      me={me}
      renewal={MOCK_RENEWAL}
      onRenewal={() => {}}
      onSend={async () => true}
    />,
  );
};

describe("FightPanel", () => {
  it("keeps only the renewal row in a fight without statuses", () => {
    show({ ...ME, statuses: [], ended: [] });
    expect(screen.getByLabelText("Regeneracja na turę")).toBeTruthy();
    expect(screen.queryByText("Twoje statusy")).toBeNull();
  });

  it("shows statuses, and one that has just run out", () => {
    show({ ...ME, statuses: [], ended: ["Ogłuszenie"] });
    expect(screen.getByRole("region", { name: "Twoje statusy" })).toBeTruthy();
    expect(screen.getByText("Minęło: Ogłuszenie")).toBeTruthy();
  });

  it("takes the initiative right before a fight, and says nothing the rest of the time", () => {
    const me = { ...ME, statuses: [], ended: [] };
    const { container, unmount } = show(me, { combat: null });
    expect(container.childElementCount).toBe(0);
    unmount();
    show(me, { combat: null, rolling: true });
    expect(screen.getByLabelText("Twoja inicjatywa")).toBeTruthy();
  });
});
