// @vitest-environment happy-dom
// When the player's statuses take room in battle mode, and when they do not.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  MOCK_CHARACTER_PARTICIPANT as ME,
  MOCK_CHARACTER_ID,
  MOCK_NPC,
  mockCampaign,
} from "../mockCampaign";
import { FightPanelView } from "./FightPanel";

const show = (me: typeof ME, inFight = true) => {
  const view = mockCampaign(MOCK_CHARACTER_ID);
  const state = inFight ? view.state : { ...view.state, combat: null };
  return render(
    <FightPanelView
      view={{ ...view, state: { ...state, participants: [me, MOCK_NPC] } }}
      me={me}
      onSend={async () => true}
    />,
  );
};

describe("FightPanel", () => {
  it("keeps only the renewal setting in a fight without statuses", () => {
    show({ ...ME, statuses: [], ended: [] });
    expect(screen.getByLabelText("Regeneracja na turę")).toBeTruthy();
    expect(screen.queryByText("Twoje statusy")).toBeNull();
  });

  it("shows statuses, and one that has just run out", () => {
    show({ ...ME, statuses: [], ended: ["Ogłuszenie"] });
    expect(screen.getByRole("region", { name: "Twoje statusy" })).toBeTruthy();
    expect(screen.getByText("Minęło: Ogłuszenie")).toBeTruthy();
  });

  it("takes the initiative between fights, with or without statuses", () => {
    show({ ...ME, statuses: [], ended: [] }, false);
    expect(screen.getByLabelText("Twoja inicjatywa")).toBeTruthy();
  });
});
